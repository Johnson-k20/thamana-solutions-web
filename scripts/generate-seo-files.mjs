import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
const outputDirectory=path.resolve("dist");
const siteUrl=process.env.PUBLIC_SITE_URL?.replace(/\/$/,"");

async function collectHtmlFiles(directory,root=directory){
  const entries=await readdir(directory,{withFileTypes:true});
  const files=[];
  for(const entry of entries){
    const absolute=path.join(directory,entry.name);
    if(entry.isDirectory())files.push(...await collectHtmlFiles(absolute,root));
    else if(entry.isFile()&&entry.name.endsWith(".html")&&entry.name!=="404.html")files.push(absolute);
  }
  return files.map((file)=>{
    const relative=path.relative(root,file).split(path.sep).join("/");
    const route=relative==="index.html"?"/":relative.endsWith("/index.html")?"/"+relative.slice(0,-"index.html".length):"/"+relative.replace(/\.html$/,"")+"/";
    return route.replace(/\/+/g,"/");
  });
}
if(!siteUrl||!/^https:\/\//i.test(siteUrl)){
  await writeFile(path.join(outputDirectory,"robots.txt"),"User-agent: *\nDisallow: /\n","utf8");
  console.warn("PUBLIC_SITE_URL is missing or not HTTPS. Sitemap omitted and robots.txt blocks indexing.");
  process.exit(0);
}
const routes=await collectHtmlFiles(outputDirectory);
const entries=routes.map((route)=>"  <url><loc>"+new URL(route,siteUrl).toString()+"</loc></url>");
const sitemap=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...entries,'</urlset>',''].join("\n");
const robots=["User-agent: *","Allow: /","Sitemap: "+siteUrl+"/sitemap.xml",""].join("\n");
await Promise.all([writeFile(path.join(outputDirectory,"sitemap.xml"),sitemap,"utf8"),writeFile(path.join(outputDirectory,"robots.txt"),robots,"utf8")]);
console.log("Generated sitemap.xml with "+routes.length+" routes and production robots.txt.");
