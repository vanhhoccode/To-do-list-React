import '../App.css'


//const categorys = ['Tất cả','Học tập','Giải trí','Gia đình','Công việc','Tiết kiệm'];

function Category({categories, selectedCategory, onSelect}) {
    return (
        <div className='list-category'>
           {categories.map((cat) => (
            <button 
                key = {cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => onSelect(cat)}
                >
                    {cat}
                </button>
           ))}
        </div>

    )
}

export default Category


//khi click vao 1 category thi filter trong task ra cac task co category nhu the