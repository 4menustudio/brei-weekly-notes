(() => {
  const params = new URLSearchParams(location.search);
  const rawQuery = (params.get("q") || "").trim();
  const query = rawQuery.toLocaleLowerCase();
  const selectedCategory = params.get("category") || "";
  const selectedDate = params.get("date") || "";
  const list = document.getElementById("blog-posts");
  if (!list) return;

  const rows = [...list.querySelectorAll(".post-row")];
  const label = document.getElementById("results-label");
  let count = 0;

  rows.forEach(row => {
    const matches = (!selectedCategory || row.dataset.category === selectedCategory) &&
      (!selectedDate || row.dataset.date === selectedDate) &&
      (!query || (row.dataset.search || "").toLocaleLowerCase().includes(query));
    row.hidden = !matches;
    if (matches) count++;
  });

  if (label) {
    label.textContent = query
      ? `「${rawQuery}」的搜尋結果：${count} 篇`
      : `共 ${count} 篇文章`;
  }
})();
