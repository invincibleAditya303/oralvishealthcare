const express = require('express')

const app = express()
const cors = require('cors')
app.use(express.json())

const allowedOrigins = [
  'http://localhost:5173', // Local development
  'https://categorieslist.onrender.com', // Production domain
]

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: 'GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE',
};

app.use(cors(corsOptions))

require('dotenv').config()
const cloudinary = require('cloudinary').v2

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
})

const multer = require('multer')
const {CloudinaryStorage} = require('multer-storage-cloudinary')

const path = require('path')
const dbPath = path.join(__dirname, 'scanData.db')

const {open} = require('sqlite')
const sqlite3 = require('sqlite3')

const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const PORT = process.env.PORT || 5000

let db = null

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'categories',
    allowed_formats: ['jpg', 'jpeg', 'png']
  }
})

const upload = multer({storage: storage})

const intializeDbAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })

    app.listen(PORT, () => {
      console.log('Server running at http://localhost:5000')
    })
  } catch (e) {
    console.log(`DB Error: ${e.messsage}`)
  }
}

intializeDbAndServer()

//Add User API
app.post('/register', async (request, response) => {
    const {email, password, role} = request.body
  
    const hashedPassword = await bcrypt.hash(password, 10)
  
    const selectUserQuery = `
    SELECT 
      * 
    FROM
      users
    WHERE
     email = "${email}";`
  
    const dbUser = await db.get(selectUserQuery)
  
    if (dbUser === undefined) {
      if (password.length >= 5) {
        const createUserQuery = `
        INSERT INTO
          users (email, password, role)
          VALUES ("${email}", "${hashedPassword}", "${role}");
        `
  
        await db.run(createUserQuery)
        response.json('User created successfully')
      } else {
        response.status(400)
        response.json('Password is too short')
      }
    } else {
      response.status(400)
      response.json('User already exists')
    }
  })

//Get Login API
app.post('/login', async (request, response) => {
    const {email, password} = request.body
    console.log(request.body)
  
    const getUserQuery = `
      SELECT
        *
      FROM
        users
      WHERE
        email = "${email}";
    ` 
    const dbUser = await db.get(getUserQuery)
  
    if (dbUser === undefined) {
       response.status(400)
      response.json('Invalid user')
    } else {
      const isPasswordMatched = await bcrypt.compare(password, dbUser.password)
  
      if (isPasswordMatched === true) {
        const payload = {
            id: dbUser.id,
            email: dbUser.email,
            role: dbUser.role,
          }
          const jwtToken = jwt.sign(payload, 'userDetails')
          response.json(jwtToken)
      } else {
        response.status(400)
        response.json('Invalid password')
      }
    }
  })

  //Middleware Function
  const authencationToken = (request, response, next) => {
    let jwtToken
    const authHeader = request.headers['authorization']
  
    if (authHeader !== undefined) {
      jwtToken = authHeader.split(' ')[1]
    }
  
    if (jwtToken === undefined) {
      response.status(401)
      response.json('Authenctication error')
    } else {
      jwt.verify(jwtToken, 'userDetails', async (error, payload) => {
        if (error) {
          response.status(401)
          response.json('Invalid JWT Token')
        } else {
          request.payload = payload
          next()
        }
      })
    }
  }

  //UPLOAD new scan API
  app.post('/upload', authencationToken, upload.single('uploadImage'), async (request, response) => {
    const {patientName, patientId, scanType, region, uploadDate} = request.body
    const uploadImage = request.file.path
    

    if (request.payload.role === "technician") {
        const uploadScanQuery = `
            INSERT INTO scans (
                patient_name, patient_id, scan_type, region, image_url, upload_date
            )
            VALUES ('${patientName}', '${patientId}', '${scanType}', '${region}', '${uploadImage}', ${uploadDate});
        `

        await db.run(uploadScanQuery)
        response.status(200)
        response.json("Scan uploaded successfully")
    } else {
        response.status(400)
        response.json("Scan already exists")
    }
  })

  //GET all scans API
  app.get('/scans', authencationToken, async (request, response) => {
    if (request.payload.role === "doctor") {
      const getAllScansQuery = `
          SELECT
              *
          FROM
              scans
          ORDER BY
              id;
      `

      const allScans = await db.all(getAllScansQuery)

      response.status(200)
      response.json(allScans)
    } else {
      response.status(401)
      response.json("Not authorized to view the scan reports")
    }
  })