const fetchPosts = async () => {
  try {
    const response = await fetch("687eade4efe65e5200875629.mockapi.io/api/v1/posts");
    if (!response.ok) throw new Error("API error");
    const posts = await response.json();
    return posts.filter(p => p && p.name);
  } catch {
    return null;
  }
};

const groupByUser = (posts) => {
  return Object.values(
    posts.reduce((acc, post) => {
      const user = post.name;
      acc[user] = acc[user] || { createdAt: post.createdAt, name: user, comment: post.comment, id: post.id, count: 0 };
      acc[user].count++;
      return acc;
    }, {})
  ).map(({ count, name }) => ({ Usuario: name, "Cantidad de Posts": count }));
};

module.exports = { fetchPosts, groupByUser, groupByUser };