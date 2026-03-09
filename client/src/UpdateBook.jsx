import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

const UpdateBook = () => {
    const {id} = useParams()
    const [values, setValues] = useState({
        publisher: "",
        name: "",
        date: "",
    })

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.put("http://localhost:3030/update/" + id, values)
            .then(res => navigate('/'))
            .catch(err => console.log(err))
    }

    useEffect(() => {
        axios.get("http://localhost:3030/getrecord/"+id)
            .then(res => setValues({...values, publisher: res.data[0].publisher, name: res.data[0].name, date: res.data[0].date, }))
            .catch(err => console.log(err))
    }, [])
    return (
        <div className='d-flex align-items-center flex-column mt-3'>
            <h2>Update book</h2>
            <form action="" className='w-50' onSubmit={handleSubmit}>
                <div class="mb-3 mt-3">
                    <label for="publisher" class="form-label">Publisher:</label>
                    <input type="text" class="form-control" id="publisher" placeholder="Enter publisher name" name="publisher" value={values.publisher} onChange={(e) => setValues({ ...values, publisher: e.target.value })} />
                </div>
                <div class="mb-3">
                    <label for="name" class="form-label">Name:</label>
                    <input type="text" class="form-control" id="name" placeholder="Enter book name" name="name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />
                </div>
                <div class="mb-3">
                    <label for="date" class="form-label">Date:</label>
                    <input type="date" class="form-control" id="date" placeholder="Enter date" name="date" value={values.date} onChange={(e) => setValues({ ...values, date: e.target.value })} />
                </div>
                <button type="submit" class="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default UpdateBook