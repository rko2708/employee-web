import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const UpdateUser = () => {
    const { id } = useParams();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
    })

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:8080/api/employee/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            console.log(data);
            navigate("/");
        } catch (e) {
            console.log('Error updating employee', e.message);
        }
    }

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/employee/${id}`);
                const data = await response.json();
                setFormData(data);
            } catch (e) {
                console.log('Error fetching data', e.message);
            }
        }
        fetchEmployee();
    }, [id]);



    return <div>
        <Form onSubmit={handleSubmit}>
                <Form.Group controlId='formBasicName'>
                    <Form.Control 
                        type='text' 
                        name='name'
                        placeholder='Enter name' 
                        value={formData.name} 
                        onChange={handleInputChange}
                    />
                </Form.Group>

                <Form.Group controlId='formBasicName'>
                    <Form.Control 
                        type='text' 
                        name='email'
                        placeholder='Enter email' 
                        value={formData.email} 
                        onChange={handleInputChange}
                    />
                </Form.Group>

                <Form.Group controlId='formBasicName'>
                    <Form.Control 
                        type='text' 
                        name='phone'
                        placeholder='Enter phone number' 
                        value={formData.phone} 
                        onChange={handleInputChange}
                    />
                </Form.Group>

                <Form.Group controlId='formBasicName'>
                    <Form.Control 
                        type='text' 
                        name='department'
                        placeholder='Enter department' 
                        value={formData.department} 
                        onChange={handleInputChange}
                    />
                </Form.Group>

                <Button variant='primary' type='submit' className='w-100'>
                    Update Employee
                </Button>
            </Form>
    </div>;
}

export default UpdateUser;