import { useState } from "react"
import './App.css'
// const gifts = [
//     'RTX 4050',
//     'RAM 8G',
//     'RYZEN 5'
// ]


const courses = [
    {
        id: 1,
        name: 'HTML, CSS'
    },
    {
        id: 2,
        name: 'JS'
    },
    {
        id: 3,
        name: 'ReactJS'
    }
]


// - tao 1 mang state chua cac chi so cua bien 
// - duyet qua mang courses va render ra trinh duyet
// - o cac thẻ input của mảng courses có props checked
// - kiểm tra nếu mảng checked chứa id của thẻ input thì mới cho tick 
// ở hàm handelChecked nếu id đấy đã có trong checked thì lọc và return lại mảng ko có id đấy ng lại thì thêm vào

function MyApp() {
    const [checked,setChecked] = useState([]);

    const handelChecked  = (id) => {
        const isChecked = checked.includes(id);
        if(isChecked) {
             //truoc khi code hay nghi kieu du lieu cua no la gi no chua cai gi
             setChecked(prev => prev.filter((t) => t !== id))
        }else {
          setChecked((prev) => [...prev,id])
        }
    }


    return (
       courses.map((course) => (
            <div className = "checkbox-courses" key = {course.id}>
                <input type="checkbox"
                checked = {checked.includes(course.id)} 
                onChange={() => handelChecked(course.id)}
                />
                <h1>{course.name}</h1>
            </div>
       ))
    )
}

export default MyApp