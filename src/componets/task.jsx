import { useEffect ,useState} from 'react'
import '../App.css'
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import { FaStar } from "react-icons/fa";



//xay dung 1 ham xoa tai day
//lam 2 viec thuc hien xoa du lieu o task
//sau do la gui di duoc id cho thang cha de no xoa goi API
//tat ca moi viec deu duoc thuc hien thong qua thang task
function Task({task,onclickDelete,onclickEdit,ontogglecheck}) {

    // const handleDeleteTask = (id) => {
    //     const newArr = task.filter((t) => t.id !== id);
    //     onclickDelete(newArr);
    // }

    const [edit,setEdit] = useState([]);//loc xem neu id cua thang can edit bang thang id thi chuyen ve o input
    //thang icon edit se goi ham nay
    const [editvalue,seteditvalue] = useState('');



    const handleUpdate = (e,id,value) => {
        if(e.key === 'Enter') {
             onclickEdit(id,value)
            setEdit(prev => prev.filter((t) => t !== id))
            seteditvalue('') // clear sau khi update

        }
    }
    // {isEdit === item.id ? (
    //       // Nếu đang edit task này thì hiện input
    //       <input
    //         type="text"
    //         value={editValue}
    //         onChange={(e) => setEditValue(e.target.value)}
    //         onKeyDown={(e) => handleUpdate(e, item.id, editValue)}
    //         autoFocus
    //       />
    //     ) : (
    //       <h1 className={item.completed ? "task-checked" : "task"}>
    //         ID:{item.id} {item.taskName}
    //       </h1>
    //     )}
    
     
    return (
        <div className='task-list'>
        {task.map((task) => (/*làm chức năng sửa*/
           <div className='detail-task' key = {task.id}>
            {edit.includes(task.id) ? (
                <input
            type="text"
            value={editvalue}
            onChange={(e) => seteditvalue(e.target.value)}
            onKeyDown={(e) => handleUpdate(e, task.id, editvalue)}
            autoFocus
          />
            ) : (<div className={task.completed ? "task-checked task-item" : "task task-item"} >
                <div className='deadline'>
                    <p>Dedline</p>
                    <li className='time'>{task.deadline}</li>
                </div>
                <div className='taskname-cate'>
                    <h2>{task.taskName}</h2> 
                    <p> {task.category}</p>
                </div> 
                </div>)}
                <div className='icons'>
                <FaTrash className='icon' onClick={() => onclickDelete(task.id)}/>
                <FaEdit  className='icon edit' onClick={() => {
                    seteditvalue(task.taskName)
                    setEdit(prev => [...prev,task.id])} }/>
                <FaStar className='icon star'/>    
                <input type="checkbox" className='check-input' checked={task.completed}
                onChange={(e) => ontogglecheck(task.id, e.target.checked)}
                />
                </div> 
           </div> 
        )
        )}
        </div>
    )
}

export default Task