// MongoDB 공식 드라이버에서 DB 접속 클라이언트를 가져옴
import { MongoClient } from "mongodb";

// .env.local 의 MONGODB_URI (Atlas 접속 주소)를 읽음
const uri = process.env.MONGODB_URI;
// 사용할 데이터베이스 이름 (설정이 없으면 "linknamu")
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 전역 객체에 연결을 보관하기 위한 TypeScript 타입 선언
declare global {
  // 한 번 만든 DB 연결(Promise)을 담아 둘 전역 변수 (전역 var 선언은 eslint 규칙에 걸리므로 다음 줄만 예외 처리)
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// 접속 주소가 설정되어 있는지 여부 (없으면 클릭 수 기능을 건너뜀)
export const isDbConfigured = Boolean(uri);

// DB 연결을 하나만 만들어 재사용하도록 돌려주는 함수
function getClientPromise(): Promise<MongoClient> {
  // 접속 주소가 없으면 바로 오류를 냄
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  // 개발 중 코드 수정(HMR)마다 연결이 계속 생기지 않도록, 아직 연결이 없을 때만 새로 만듦
  if (!global._mongoClientPromise) {
    // Atlas에 접속을 시작하고 그 결과를 전역 변수에 저장
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  // 저장해 둔 연결을 돌려줌
  return global._mongoClientPromise;
}

// 클릭 수가 저장되는 clicks 컬렉션(테이블)을 꺼내는 함수
export async function getClicksCollection() {
  // DB 연결이 끝날 때까지 기다림
  const client = await getClientPromise();
  // 문서 형태는 { _id: 링크 id, count: 클릭 수 }
  return client.db(dbName).collection<{ _id: string; count: number }>("clicks");
}

// 모든 링크의 클릭 수를 { 링크id: 숫자 } 형태로 한 번에 가져오는 함수
export async function getClickCounts(): Promise<Record<string, number>> {
  // DB 설정이 없으면 빈 결과를 돌려줌
  if (!isDbConfigured) return {};
  // DB 오류가 나도 페이지가 깨지지 않도록 감쌈
  try {
    // clicks 컬렉션의 문서를 전부 읽어 옴
    const docs = await (await getClicksCollection()).find().toArray();
    // [{_id, count}, ...] 배열을 { _id: count } 객체로 바꿔 돌려줌
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    // 실패 원인을 서버 로그에 남김
    console.error("클릭 수 조회 실패:", err);
    // 실패하면 빈 결과로 대신함 (화면에는 0회로 보임)
    return {};
  }
}
