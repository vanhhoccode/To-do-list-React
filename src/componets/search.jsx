import '../App.css'
import { useState } from 'react'

function Search({ task }) {
  const [taskf, setTaskf] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  // Hàm lọc task
  const taskfined = (value) => {
    const result = task.filter((t) =>
      t.taskName.toLowerCase().includes(value.toLowerCase())
    );
    return result.length > 0 ? result : "No task found";
  };

  // Xử lý khi nhấn Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const result = taskfined(taskf);
      setSearchResult(result);
    }
  };

  return (
    <div className='list-task-searched'>
      <div className='search-wrapper'>
        {/* Ô input */}
        <input
          type="text"
          value={taskf}
          onChange={(e) => setTaskf(e.target.value)}
          className="input-search"
          placeholder="Search task..."
          onKeyDown={handleKeyDown}
        />

        {/* Kết quả search */}
        {searchResult && (
          <div className='search-results'>
            {typeof searchResult === 'string' ? (
              <li className='detail-task'>{searchResult}</li>
            ) : (
              <ul>
                {searchResult.map((t) => (
                  <li key={t.id} className='task-searched'>
                    {t.taskName}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
