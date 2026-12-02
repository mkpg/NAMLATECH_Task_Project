import express from 'express';
import cors from 'cors';
import pool from './config/db.js';
import multer from 'multer';
import {unlink} from 'fs/promises';
import path from 'node:path';



const app = express();
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
    destination: (request, file, cb) => {
        cb(null, 'uploads/');
    },

    filename: (request, file, cb) => {
        const ext = path.extname(file.originalname);
        const filename = `${Date.now()}${ext}`;
        cb(null, filename);
    }
});

const upload = multer({ storage });



app.delete('/api/hotels/:id',async(request,response)=>{

    const id = Number(request.params.id);
    
    if(!Number.isInteger(id) || id <= 0){
        return response.status(400).json({error:'Invalid hotel ID'});
    }

    const getting = await pool.query(`select * from hotels where id=$1`,[id]);
    
    if (getting.rowCount === 0){
        return response.status(404).json({error:'Hotel not found'});
    }
    
    const img_path = getting.rows[0].image;
    

    
    const result = await pool.query(`delete from hotels where id=$1`,[id]);
    if (result.rowCount === 0){
        return response.status(404).json({error:'Hotel not found'});
    }
    if(img_path){
        const file = path.basename(img_path);
        await unlink (path.resolve('uploads',file));
    }
    response.json({message:`Hotel with id ${id} deleted successfully`});
});


app.put('/api/hotels/:id',upload.single('image'),async(request,response)=>{
    const id = Number(request.params.id);
    const title = request.body.title;
    const desc = request.body.description;
    const img = request.file?.path;
    const lat = request.body.latitude;
    const long = request.body.longitude;
    const price = request.body.price;

    if(Number.isInteger(id) && id <= 0){
        return response.status(400).json({error:'Invalid hotel ID'});
    }
    if(!title || !desc || lat===null || lat==='' || long===null || long==='' || lat===undefined || long===undefined || price===null || price===undefined|| price===''){
        return response.status(400).json({error:'All fields except image are required'});
    }
    if(lat<-90 || lat>90 || long<-180 || long>180){
        return response.status(400).json({error:'Invalid latitude or longitude values'});
    }
    if(price<0){
        return response.status(400).json({error:'Price cannot be negative'});
    }
    if(!Number.isFinite(Number(lat)) || !Number.isFinite(Number(long)) || !Number.isFinite(Number(price))){
        return response.status(400).json({ error: 'Coordinates and price must be numbers' });
    }



    const result = await pool.query(`update hotels set title=$1,description=$2,image=COALESCE($3, image),latitude=$4,longitude=$5,price=$6 where id=$7`,[title,desc,img,lat,long,price,id]);
    if (result.rowCount === 0){
        return response.status(404).json({error:'Hotel not found'});
    }
    else {
        response.json({message:'Hotel updated successfully'});
    }
});

app.post('/api/hotels',upload.single('image'),async(request,response)=>{

        const title = request.body.title;
        const desc = request.body.description;
        const img = request.file?.path;
        const lat = request.body.latitude;
        const long = request.body.longitude;
        const price = request.body.price;
        
        // console.log('Received hotel data:', { title, desc, img, lat, long, price });

        if(!title || !desc || !img || lat===null || lat==='' || long===null || long==='' || lat===undefined || long===undefined || price===null || price===undefined|| price===''){
            return response.status(400).json({error:'All fields are required'});
        }
        else if(lat<-90 || lat>90 || long<-180 || long>180){
            return response.status(400).json({error:'Invalid latitude or longitude values'});
        }
        else if(price<0){
            return response.status(400).json({error:'Price cannot be negative'});
        }
        else if(!Number.isFinite(Number(lat)) || !Number.isFinite(Number(long)) || !Number.isFinite(Number(price))){
            return response.status(400).json({ error: 'Coordinates and price must be numbers' });
        }

       await pool.query(`insert into hotels(title,description,image,latitude,longitude,price) 
            values($1,$2,$3,$4,$5,$6)`,[title,desc,img,lat,long,price]);
    response.json
    ({
        message:'Hotel added successfully'
    });
    // console.log('Request body:',request.body);
    // console.log('Request file:',request.file);
})


app.get('/api/hotels/:id', async (request, response) => {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return response.status(400).json({ error: 'Invalid hotel ID' });
    }

    const result = await pool.query(
        'SELECT * FROM hotels WHERE id = $1',
        [id]
    );

    if (result.rowCount === 0) {
        return response.status(404).json({ error: 'Hotel not found' });
    }

    response.json(result.rows[0]);
});

app.get('/api/hotels',async(request,response)=>{
    const title = request.query.title;
    const maxPrice = request.query.maxPrice;
    const minPrice = request.query.minPrice;

    const values = [];
    const conditions = [];

    const needed_pg = Number(request.query.page);
    const page = Number.isInteger(needed_pg) && needed_pg > 0 ? needed_pg : 1; 

    const needed_lmt= Number(request.query.limit);
    if (needed_lmt > 100) {
        return response.status(400).json({ error: 'Limit cannot exceed 100' });
    }
    const limit = Number.isInteger(needed_lmt) && (needed_lmt > 0 ) ? needed_lmt : 10;

    if(title){
        values.push(`%${title}%`);
        conditions.push(`title ILIKE $${values.length }`);
    }
    if(maxPrice){
        values.push(maxPrice);
        conditions.push(`price <= $${values.length}`);
    }
    if(minPrice){
        values.push(minPrice);
        conditions.push(`price >= $${values.length}`);
    }
    const filter_vals = [...values]; 
    const offset = (page - 1) * limit;
    values.push(limit);
    const limitpos = `$${values.length}`;
    values.push(offset);
    const offsetpos = `$${values.length}`;

    const result = await pool.query(`SELECT * FROM hotels ${conditions.length ? 'where ' + conditions.join(' and ') : ''} order by id 
    limit ${limitpos}::integer offset ${offsetpos}::integer`, values);
    const count  = await pool.query(`SELECT COUNT(*) FROM hotels ${conditions.length ? 'where ' + conditions.join(' and ') : ''}`, filter_vals);

    // const result = await pool.query(`select * from hotels where title ilike $1 or price <=$2 and price >=$3`,[`%${title}%`,maxPrice,minPrice]);
    // console.log(result.rows[0].title);
    response.json({hotels:result.rows,count:Number(count.rows[0].count)});
})
app.use('/uploads', express.static('uploads'));


async function createTable(){
try{
    await pool.query(`
        Create table if not exists hotels(
        id serial primary key,
         image text,title text,
          description text,
           latitude decimal(10,7),
            longitude decimal(10,7),
             price numeric(10,2));`
            );
    console.log('hotels Table created successfully');
}

catch(er){
    console.log('Error creating hotels table',er);
    throw er;
    }
}

async function startServer(){
    try{
        await createTable();
        app.listen(5000,() => {console.log('Server is running on port 5000')});
    }
    catch(er){
        console.log('Error starting server',er);
        throw er;
    }
}

startServer();