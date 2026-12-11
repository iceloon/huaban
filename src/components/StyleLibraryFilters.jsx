/** Controlled filters: changing any filter resets the visible page in the caller. */
export function StyleLibraryFilters({ h, css, SearchIcon, categories, category, onCategory, query, onQuery, scope, onScope }) {
  // Render siblings without an extra layout wrapper.
  return [
    <nav key="categories" className={css.categoryBar} aria-label="风格分类">
      {['全部', ...categories].map(item => <button key={item} type="button"
        className={`${css.category}${category === item ? ` ${css.categoryActive}` : ''}`}
        aria-pressed={category === item} onClick={() => onCategory(item)}>{item}</button>)}
    </nav>,
    <div key="toolbar" className={css.toolbar}>
      <label className={css.search}>
        <SearchIcon size={16} aria-hidden="true" />
        <span className="sr-only">搜索风格</span>
        <input type="search" value={query} placeholder="搜索风格、提示词或分类" aria-label="搜索风格、提示词或分类" onChange={event => onQuery(event.target.value)} />
      </label>
      <div className={css.viewTabs} role="tablist" aria-label="风格范围">
        {[['all','全部'],['favorites','收藏']].map(([id,label]) => <button key={id} type="button" role="tab"
          aria-selected={scope === id} className={`${css.viewTab}${scope === id ? ` ${css.viewTabActive}` : ''}`}
          onClick={() => onScope(id)}>{label}</button>)}
      </div>
    </div>,
  ];
}
