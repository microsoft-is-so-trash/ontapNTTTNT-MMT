import { Sandbox } from "@vercel/sandbox";

const RETRIES = 6;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Tạo sandbox 1 vCPU; nếu Vercel báo 429 (hết hạn mức vCPU tạm thời) thì chờ rồi thử lại. */
export async function createSandbox(timeout) {
  for (let i = 0; ; i++) {
    try {
      return await Sandbox.create({ runtime: "python3.13", timeout, resources: { vcpus: 1 }, persistent: false });
    } catch (e) {
      const wait = Number(/wait about (\d+) seconds/.exec(e.message)?.[1] || 3);
      if (!/429/.test(e.message) || i >= RETRIES) throw e;
      await sleep((wait + 1) * 1000);
    }
  }
}
