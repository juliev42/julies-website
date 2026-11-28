import { writingArchive } from "../src/worker.js";

export default { fetch: (request: Request) => writingArchive(request) };
