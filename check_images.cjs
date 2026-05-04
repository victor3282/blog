const fs = require('fs');

const fileContents = [
  ...fs.readFileSync('src/data/posts.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
  ...fs.readFileSync('src/data/posts-part2.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
  ...fs.readFileSync('src/data/posts-part3.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
  ...fs.readFileSync('src/data/posts-part4.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
  ...fs.readFileSync('src/data/posts-part5.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
  ...fs.readFileSync('src/data/posts-part6.ts', 'utf8').matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g),
].map(m => m[0]);

const uniqueUrls = [...new Set(fileContents)];

async function run() {
  for (const url of uniqueUrls) {
    try {
      const resp = await fetch(url + '?auto=format&fit=crop&w=800&q=80', { method: 'HEAD' });
      if (resp.status >= 400 && resp.status !== 403) {
        console.log("BROKEN:", url, resp.status);
      }
    } catch(e) {
      console.log("ERR:", url, e.message);
    }
  }
}
run();
