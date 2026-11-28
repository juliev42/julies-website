import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";
import { journalImageRoot, personalPhotos, privateImageRoot } from "../.build/content/elsewhere.js";

const request = (pathname) => worker.fetch(new Request("https://juliev.xyz" + pathname), {});

test("journal drafts are unavailable in the public HTML and static bundles", async () => {
  const response = await request("/elsewhere");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(!html.includes(privateImageRoot));

  for (const photo of personalPhotos) {
    assert.equal((await request(journalImageRoot + photo.src)).status, photo.published ? 200 : 404, photo.src);
    assert.equal((await request(privateImageRoot + photo.src)).status, 404, photo.src);
    if (!photo.published) {
      assert.ok(!html.includes(photo.src), photo.src);
      for (const extension of ["jpg", "JPG", "jpeg", "webp", "HEIC"]) {
        assert.equal((await request("/assets/" + photo.sourceName + "." + extension)).status, 404, photo.sourceName);
      }
    }
  }
});
