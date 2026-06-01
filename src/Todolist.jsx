import React, { useState, useMemo } from 'react';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { v4 as uuidv4 } from 'uuid'; // يفضل استخدام مكتبة للـ ID أو Date.now()
import Todo from './Todo';


// context 
import { useContext  , useEffect} from 'react';
import { Mycontexte } from './Context/Mycontexte';

export default function Todolist() {
    const { todos, settodos } = useContext(Mycontexte);
    const [inputvalue, setinputvalue] = useState("");
    
    // state للفلترة (all, completed, not-completed)
    const [filterType, setFilterType] = useState("all"); 
    const [error, setError] = useState(false); 

    // geting data from localstorage 
    useEffect ( ()  => { 
        const storagetodos =  JSON.parse(localStorage.getItem('todos'))
        settodos(Array.isArray(storagetodos) ? storagetodos : [])
    } , [])

   

    // دالة الحذف
    const handldeleteclick = (id) => {
        const filtertodo = todos.filter((todo) => {
            return todo.id !== id;
        });
        settodos(filtertodo);
        localStorage.setItem("todos" , JSON.stringify(filtertodo))

        
    };

    // دالة الإضافة
    const handladd = () => {
        if (inputvalue.trim() === "") { 
            setError(true);
            return;
        }

        const addtodo = {
            id: Date.now(), // طريقة أفضل لتوليد id فريد بدون متغير خارجي
            title: inputvalue,
            iscomplet: false,
            details: "" 
        };
        const addedtodo  =  [...todos, addtodo]
        settodos(addedtodo);
        setinputvalue("");
        setError(false);
        localStorage.setItem("todos" , JSON.stringify(addedtodo))
    };

    
    const handldone = (id) => {
        const done = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, iscomplet: !todo.iscomplet };
            }
            return todo;
        });
        settodos(done);
        localStorage.setItem("todos" , JSON.stringify(done))

    };

    
    
    const displayedTodos = useMemo(() => {
        if (filterType === "completed") {
            return todos.filter(t => t.iscomplet === true);
        } else if (filterType === "not-completed") {
            return todos.filter(t => t.iscomplet === false);
        } else {
            return todos; // حالة "الكل"
        }
    }, [todos, filterType]);


    
    const getButtonVariant = (type) => {
        return filterType === type ? "contained" : "outlined";
    };

    return (
        <Container maxWidth="md" sx={{ 
            backgroundColor: "#fff", 
            marginTop: "50px", 
            padding: "30px", 
            borderRadius: "15px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.1)"
        }}>

            <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <h2 className='title' style={{ color: "#1976d2", fontWeight: "bold" }}>مهامي</h2>
                <hr style={{ border: "1px solid #eee", width: "50%" }} />
            </div>

            {/* أزرار الفلترة */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "30px" }}>
                <ButtonGroup dir="ltr" variant="outlined" aria-label="text button group">
                    <Button 
                        onClick={() => setFilterType("not-completed")} 
                        variant={getButtonVariant("not-completed")}
                        color="error"
                    >
                        غير منجز
                    </Button>
                    <Button 
                        onClick={() => setFilterType("completed")} 
                        variant={getButtonVariant("completed")}
                        color="success"
                    >
                        منجز
                    </Button>
                    <Button 
                        onClick={() => setFilterType("all")} 
                        variant={getButtonVariant("all")}
                        color="primary"
                    >
                        الكل
                    </Button>
                </ButtonGroup>
            </div>

            {/* قائمة المهام */}
            <div className='todo' style={{ maxHeight: "400px", overflowY: "auto", padding: "10px" }}>
                {displayedTodos.length === 0 ? (
                    <h4 style={{textAlign: "center", color: "#aaa"}}>لا توجد مهام حالياً</h4>
                ) : (
                    displayedTodos.map((todo) => {
                        return (
                            <Todo 
                                key={todo.id} 
                                todo={todo} 
                                handldeleteclick={handldeleteclick} 
                                handldone={handldone} 
                            />
                        );
                    })
                )}
            </div>

            {/* خانة الإضافة */}
            <Grid container spacing={2} sx={{ marginTop: "20px" }} alignItems="center">
                <Grid item xs={9}>
                    <TextField 
                        fullWidth 
                        label="عنوان المهمة" 
                        variant="outlined" 
                        value={inputvalue}
                        error={error}
                        helperText={error ? "المرجو إدخال عنوان للمهمة" : ""}
                        onChange={(e) => { 
                            setinputvalue(e.target.value);
                            setError(false);
                        }}
                    />
                </Grid>
                <Grid item xs={3}>
                    <Button 
                        fullWidth 
                        onClick={handladd} 
                        size="large" 
                        variant="contained" 
                        color="primary"
                        sx={{ height: "56px" }} // نفس ارتفاع الـ TextField
                    >
                        إضافة
                    </Button>
                </Grid>
            </Grid>

        </Container>
    )
}