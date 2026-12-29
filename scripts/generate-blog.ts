import path from "node:path";
import { writePostsModule } from "./blog-lib";

const projectRoot = path.resolve(import.meta.dirname, "..");
const posts = writePostsModule(projectRoot);
console.log(
  `[blog] ${posts.length} post(s) → client/src/generated/posts.ts`
);
