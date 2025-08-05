import React, { useEffect } from 'react'
import CRUD_OP from '../services/Employee.services'
import Navbar from '../navbar/Navbar';

const { updateEmployee } = CRUD_OP;

export default function UpdateEmp() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState()
    const [age, setAge] = useState()
    const [dept, setDept] = useState("")
    const [empType, setEmpType] = useState("")
    const [salary, setSalary] = useState()
    const [address, setAddress] = useState("")
    const [message, setMesage] = useState({ error: false, msg: "" })


    useEffect(() => {
        if (state) {
            setName(state.name || "")
            setEmail(state.email || "")
            setPhone(state.phone || "")
            setAge(state.age || "")
            setAddress(state.address || "")
            setSalary(state.salary || "")
            setEmpType(state.empType || "")
            setDept(state.dept || "")
        }
    }, [state])
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name ||
            !email ||
            !phone ||
            !age ||
            !address ||
            !dept ||
            !empType ||
            !salary
        ) {
            setMesage({ error: true, msg: "All fields are mandatory..." })
            return;
        }
        const updateEmp = {
            name,
            email,
            phone,
            address,
            dept,
            salary,
            empType,
        }
        setMesage("");
        try {
            await updateEmployee(state.id)
            setMesage({ error: false, msg: "Employee updated successfully...redirecting to home in 3 sec.." });
            setTimeout(() => {
                navigate("/")
            }, 3000)

        }
        catch (err) {

            setMesage({ error: true, msg: err.message })
        }

    }
    const navigate = useNavigate()
    return (
    
        <div className='addEmp'>
            <Navbar/>
            {message.map && (
                <div className="container-fluid d-flex justify-content-between align-items-center" style={{ fontSize: "1.4rem", backgroundColor: "lightgray", fontWeight: "500" }}>
                    <p className={message?.error ? "text-danger" : "text-success"}></p>
                    <div className="btn-cont p-2 m-2">
                        <button className="btn btn-danger" onClick={() => { setMesage(""); navigate("/") }}>Click to remove alert</button>

                    </div>
                </div>
            )}
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <form action="" className="bg-warning" onSubmit={handleSubmit}>
                    <div className="">
                        <h3 className="text-center">Update an Employee</h3>
                        <label htmlFor="exampleInputEmail1" class="form-label">Name</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setName(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Email</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setEmail(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Phone</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setPhone(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Age</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setAge(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Depertment</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setDept(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Emp Type</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setEmpType(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Address</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setAddress(e.target.value)}></input>
                        <label htmlFor="exampleInputEmail1" class="form-label">Salary</label>
                        <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='name' onChange={(e) => setSalary(e.target.value)}></input>
                    </div>
                    <div className="submit-btn-cont">
                        <button type='submit' className='btn btn-primary w-50'>Submit</button>
                        <p className="mt-2">
                            Go to <a href="/">home</a>
                        </p>
                    </div>
                </form>
            </div>

        </div>
    )
}

