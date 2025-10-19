import { useEffect, useState } from 'react'
import './App.css'
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";





var taskApi = "http://localhost:3001/tasks"
function App() {
    const [task, setTask] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isEdit,setEdit] = useState(0);//sua thanh id thuc te
    const [editValue,setEditValue] = useState('');
    const [isChecked,setChecked] = useState(0);
    useEffect(() => {  //thang nay se chay sau khi trinh duyet render ra 
        fetch(taskApi)
        .then((response) => response.json())
        .then((data) => setTask(data));
    },[]) //chi chay lan dau thoi

  const newPost = (data) => {   //thang nay de post du lieu va se chi chay khi click add task
  return fetch(taskApi, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
  //.then(res => res.json()) // lấy response về
    };



    const handleAddTask = () => { // tg tu thang ben tren
        const newTask = {
          id: task.length + 1,
          taskName: inputValue,
          completed: false
        }

        setTask([...task, newTask]); //them task moi vao mang task
        setInputValue('');//sau khi clik add task xong no se cap nhat lai input ve rong
        newPost(newTask);//goi ham nay de post du lieu len API thang nay la ham binh thuong nen dc goi luon
    }

    const deletaTask = (id) => {
       return  fetch(`${taskApi}/${id}`, {
            method: "DELETE"
         });
    };

    //ham nay duoc goi o ham handleUpdate
    const updateTask = (id,data) => {
       return fetch(`${taskApi}/${id}`, {
          method: "PATCH",
          headers: {
             "Content-Type": "application/json",
          },
          body: JSON.stringify({
             taskName: data
          }),
        })  
    }

    //Cap nhat trang thai cua check
    const updateCheck = (id,checked) => {
        return fetch(`${taskApi}/${id}`, {
          method: "PATCH",
          headers: {
             "Content-Type": "application/json",
          },
          body: JSON.stringify({
             completed: checked
          }),
        })
    }
  

    //neu isChecked = id thi moi them class
    //goi thang nay o cho h1 luon va cho no tra ve 1 cai gia tri gi day
  

    //goi o cho h1 nhung h1 lai can biet trang thai thi no moi them duoc class vao 


    //phai duoc goi o su kien onChange cua input
          const handleChecked = (checked, id) => {
                updateCheck(id, checked)
                  .then(res => res.json())
                  .then(updatedTask => {
                    setTask(prev =>
                      prev.map(t =>
                        String(t.id) === String(id) ? updatedTask : t   // ép về string để chắc chắn so sánh đúng
                      )
                    );
                  })
                  .catch(err => console.error("Lỗi updateCheck:", err));
              };



    //o cai item hien tai no co cai completed ma bay h phu dinh cai day di neu nhu no la true thi them class
   //con false thi remove

    //lay du lieu tu ham updateTask sau do cap nhat cho thanh task
          const handleUpdate = (e, id, data) => {
              if (e.key === "Enter") {
                updateTask(id, data)
                  .then((res) => res.json())
                  .then((updatedTask) => {
                    // cập nhật lại state task
                    setTask((prev) =>
                      prev.map((t) => (t.id === id ? updatedTask : t))
                    );
                    setEdit(0); // thoát chế độ edit
                  });
              }
            };


    const handleEditClick = (id, data) => { // ham nay chi co tac dung xac dinh xem thang nao can sua goi khi click vao icon delete
        setEdit(id);
        setEditValue(data); // điền taskName cũ vào input
    };

    //Gọi hàm này ở chỗ nút xóa thì nó sẽ có cả id của thằng cần xóa luôn
    //Truyền id của nó vào 

    const handleDeleteTask = (id) => {
          //Chỗ này để lock bỏ đi các task đã được xóa
          const newArrTask = task.filter((task) => task.id != id);
          setTask(newArrTask); //cập nhật lại mảng task 
        deletaTask(id)
        .then((res) => {
          if(!res.ok) {
            throw new Error("Loi")
          }
          console.log("xoa task thanh cong");
        })
        .catch((err) => console.error(err));
    }
    //sau khi chạy xong hàm này thì mới State và render lại 



    return (
  <div className="Task-Wrapper">
    <input
      type="text"
      className="input"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
    <button className="btn-add-task" onClick={handleAddTask}>
      Add Task
    </button>

    {task.map((item) => (
      <div className="task-detail" key={item.id}>
        {isEdit === item.id ? (
          // Nếu đang edit task này thì hiện input
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => handleUpdate(e, item.id, editValue)}
            autoFocus
          />
        ) : (
          <h1 className={item.completed ? "task-checked" : "task"}>
            ID:{item.id} {item.taskName}
          </h1>
        )}

        <FaTrash
          className="icon-delete"
          onClick={() => handleDeleteTask(item.id)}
        />
        <FaEdit
          className="icon-edit"
          onClick={() => handleEditClick(item.id, item.taskName)}
        />

        <input
          type="checkbox"
          className="checkbox"
          checked={item.completed} // sync UI với DB
          onChange={(e) => handleChecked(e.target.checked, item.id)}
        />
      </div>
    ))}
  </div>
  );
}
//thang input check co tre tra ra 1 cai e va gan su kien onchange
//them su ly o cho h1 neu nhu thang item.id = isChecked/
//lam sao de biet 


export default App

//lam chuc nang dau tick
//tick hoan thanh thi add 1 cai classText deco ngang qua 

//UI
//-Tao 1 cai o input khi type cua no bang checked thi them class de gach task do


//Logic 
//sử dụng thêm 1 state để quản lý trạng thái hoàn thành hay chưa
//useCompleted

//nếu có sự thay đổi trạng thái 
//Lấy và kiểm tra trạng thái ấy 
//nếu là true {thêm text decoration vào task(h1) cap nhat trang thai o trong db.jon}
//neu la false {go class cap nhat lai trong db.json la true}













