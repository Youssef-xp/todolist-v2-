import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import React from 'react';
import Button from '@mui/material/Button';
import "./Todo.css";

import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

// using context 
import { Mycontexte } from './Context/Mycontexte';
import { useContext } from 'react';
import { useState } from 'react';

export default function Todo({ todo, handldeleteclick, handldone }) {
    const { todos, settodos } = useContext(Mycontexte);

    const { title, id, iscomplet, details } = todo;

    const [open, setOpen] = React.useState(false);
    
    // State للقيم الجديدة
    const [inputupdates, setinputupdates] = useState({ title: todo.title, details: todo.details });

    // Confirmation dialog state
    const [opendailoge, setOpendailoge] = React.useState(false);

    // --- Handlers ---

  
    const handleClickdeleteOpen = () => {
        setOpendailoge(true);
    };


    const handledeleteClose = () => {
        setOpendailoge(false);
    };

  
    const handleSubmit = (event) => {
        event.preventDefault();
        handlupdate(); // ا
    };

    
    const handldelete = (id) => {
        const filtertodo = todos.filter((todo) => {
            return todo.id !== id
        })
        settodos(filtertodo)
        localStorage.setItem("todos" , JSON.stringify(filtertodo))
    };

    
    const handleClickOpen = () => {
        setinputupdates({ 
            title: todo.title, 
            details: todo.details 
        });
        setOpen(true);
    };

    const handleupdateClose = () => {
        setOpen(false);
    };

    // دالة التحديث الفعلية
    const handlupdate = () => {
        const updatetodo = todos.map((t) => {
            if (t.id === id) {
                return {
                    ...t,
                    title: inputupdates.title,
                    details: inputupdates.details
                };
            }
            return t;
        });

        settodos(updatetodo);
        setOpen(false);
        localStorage.setItem("todos" , JSON.stringify(updatetodo))

    };

    return (
        <section className='container'>
            <div className="title">
                <h3>{title}</h3>
                <p className="details">{details}</p>
            </div>
            
            <div className="buttons">
                <Button onClick={handleClickOpen} size="small" variant="contained" color="primary">
                    تعديل
                </Button>
                
                <Button size="small" variant={iscomplet ? "contained" : "outlined"} color={iscomplet ? "success" : "inherit"} onClick={() => { handldone(id) }}>
                    {iscomplet ? "تم الإنجاز" : "منجز"}
                </Button>
                
                <Button onClick={handleClickdeleteOpen} size="small" variant="contained" color="error">
                    حذف
                </Button>
            </div>

            {/* ================= UPDATE DIALOG ================= */}
            <Dialog 
                open={open} 
                onClose={handleupdateClose}
                dir="rtl" 
                fullWidth
                maxWidth="sm" 
            >
                <DialogTitle sx={{ fontFamily: 'inherit', fontWeight: 'bold' }}>تعديل المهمة</DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{ marginBottom: 2 }}>
                        يمكنك تعديل عنوان وتفاصيل المهمة من هنا.
                    </DialogContentText>
                    
                    <form onSubmit={handleSubmit}>
                        <TextField
                            autoFocus
                            margin="dense"
                            id="title"
                            label="عنوان المهمة"
                            type="text"
                            fullWidth 
                            variant="outlined" // 
                            value={inputupdates.title}
                            onChange={(e) => {
                                setinputupdates({ ...inputupdates, title: e.target.value })
                            }}
                            sx={{ marginBottom: 2 }} 
                        />

                        <TextField
                            margin="dense"
                            id="details"
                            label="التفاصيل"
                            type="text"
                            fullWidth
                            multiline 
                            rows={3}  
                            variant="outlined"
                            value={inputupdates.details}
                            onChange={(e) => {
                                setinputupdates({ ...inputupdates, details: e.target.value })
                            }}
                        />
                    </form>
                </DialogContent>
                <DialogActions sx={{ padding: 2 }}>
                    <Button onClick={handleupdateClose} color="inherit">إلغاء</Button>
                    <Button onClick={handlupdate} variant="contained" color="primary">
                        حفظ التعديلات
                    </Button>
                </DialogActions>
            </Dialog>


            {/* ================= DELETE DIALOG ================= */}
            <Dialog
                open={opendailoge}
                keepMounted
                onClose={handledeleteClose}
                dir="rtl"
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle sx={{ color: "#d32f2f", fontWeight: "bold" }}>
                    {"تأكيد الحذف؟"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-slide-description">
                        هل أنت متأكد من أنك تريد حذف هذه المهمة؟ <br/>
                        <span style={{ fontSize: '0.9em', color: '#666' }}>لا يمكن التراجع عن هذه العملية.</span>
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ padding: 2 }}>
                    <Button onClick={handledeleteClose} color="inherit" variant="text">تراجع</Button>
                    <Button 
                        onClick={() => { handldelete(id) }} 
                        color="error" 
                        variant="contained" 
                        autoFocus 
                    >
                        نعم ، احذف
                    </Button>
                </DialogActions>
            </Dialog>
        </section>
    )
}