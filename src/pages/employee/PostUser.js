import { useState } from 'react';
import './postUser.css';
import { Button, Form } from 'react-bootstrap';
// import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PostUser = () => {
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
            // const response = await axios.post('http://localhost:8080/api/employee', formData);
            const response = await fetch('http://localhost:8080/api/employee', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            console.log(data);
            navigate("/");
        } catch (e) {
            console.log('Error creating employee', e.message);
        }
    }

    return (
        <div className='center-form'>
            <h1>Post New Employee</h1>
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
                    Post Employee
                </Button>
            </Form>
        </div>
    )
}

export default PostUser;