import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [slug, title = '给这篇文章取个名字', category = '学习笔记'] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('用法：npm run new:post -- my-first-note "文章标题" "学习笔记"\n文件名请使用小写英文、数字和短横线。');
  process.exit(1);
}
if (!['学习笔记', '生活记录'].includes(category)) {
  console.error('分类请选择：学习笔记 或 生活记录');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const directory = path.join(root, 'src', 'content', 'posts');
const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
const frontmatter = `---\ntitle: ${JSON.stringify(title)}\ndescription: "用一句话介绍这篇文章。"\ndate: ${date}\ncategory: ${JSON.stringify(category)}\ntags: []\ndraft: true\n---\n\n从这里开始写正文。\n\n## 一个小标题\n\n记录你的想法。\n`;
await mkdir(directory, { recursive: true });
try {
  await writeFile(path.join(directory, `${slug}.md`), frontmatter, { flag: 'wx' });
  console.log(`已创建草稿：src/content/posts/${slug}.md\n写完后把 draft: true 改成 draft: false，即可随下次部署发布。`);
} catch (error) {
  if (error.code === 'EEXIST') {
    console.error('同名文章已存在，请换一个文件名。现有文件未被修改。');
    process.exit(1);
  }
  throw error;
}
