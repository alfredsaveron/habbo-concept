export function parseFrontmatter(content: string) {
  const match = content.match(/^---([\s\S]*?)---/);
  if (!match) return { data: {}, content };

  const yaml = match[1];
  const data: any = {};

  yaml.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      let value = valueParts.join(':').trim();
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      data[key.trim()] = value;
    }
  });

  return {
    data,
    content: content.replace(match[0], '').trim()
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  featured: boolean;
  content: string;
  tags: string[];
}

export function getAllNews(): NewsArticle[] {
  const modules = import.meta.glob('/src/content/news/*.md', { query: '?raw', eager: true });

  const news = Object.entries(modules).map(([path, content]: [string, any]) => {
    const { data, content: body } = parseFrontmatter(content.default || content);
    const id = path.split('/').pop()?.replace('.md', '') || '';

    let tagsList: string[] = [];
    if (data.tags) {
      tagsList = data.tags.split(',').map((t: string) => t.trim());
    } else if (data.category) {
      tagsList = [data.category.trim()];
    }

    return {
      id,
      title: data.title || 'Untitled',
      date: data.date || '',
      summary: data.summary || '',
      image: data.image || '',
      featured: data.featured === 'true' || data.featured === true,
      content: body,
      tags: tagsList
    };
  });

  // Sort by date (newest first)
  return news.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
