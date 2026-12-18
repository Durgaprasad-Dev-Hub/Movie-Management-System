### **Movie Management System**

Create a RESTful API for managing movies in a movie database system using **Express**, **MongoDB**, and **Mongoose**. The schema code is pre-defined in the `models/Movie.js` file, and the `server.js` code is pre-configured. Your task is to implement the **controller** and **routes** to handle CRUD operations, along with **filtering** and **sorting** capabilities.

---

### **Movie Schema**

Create a **Movie** model with the following fields:

* **movieId** (String, required, unique): A unique identifier for each movie (e.g., "MOV-123456").
* **title** (String, required): The title of the movie (e.g., "Inception").
* **director** (String, required): The director of the movie (e.g., "Christopher Nolan").
* **genre** (String, required): The genre of the movie (e.g., "Science Fiction").
* **releaseYear** (Number, required): The year the movie was released (e.g., 2010).
* **rating** (Number, required): The rating of the movie (e.g., 8.8).
* **price** (Number, required): The price of the movie (e.g., 19.99).
* **createdAt** (Date, default: Date.now): The date when the movie was added to the database.

---

### **Database Configuration**

**Database Name**: `movie_management_db`

```
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/movie_management_db
```

---

### **API Endpoints**

#### **1. POST `/movies`** - Create a New Movie

* **Description**: Adds a new movie to the database.

* **Request Body**:

  ```json
  {
    "movieId": "MOV-123456",
    "title": "Inception",
    "director": "Christopher Nolan",
    "genre": "Science Fiction",
    "releaseYear": 2010,
    "rating": 8.8,
    "price": 19.99
  }
  ```

* **Response (Success)**:

  ```json
  {
    "_id": "507f1f77bcf86cd799439011",
    "movieId": "MOV-123456",
    "title": "Inception",
    "director": "Christopher Nolan",
    "genre": "Science Fiction",
    "releaseYear": 2010,
    "rating": 8.8,
    "price": 19.99,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
  ```

* **Response (Error - Validation Failure)**:

  ```json
  {
    "message": "MovieId is required and must be unique"
  }
  ```

#### **2. GET `/movies`** - Get All Movies (With Optional Filtering and Sorting)

* **Description**: Retrieves all movies from the database with support for **filtering** and **sorting**. The query parameters allow filtering by various fields and sorting based on specific criteria.

* **Query Parameters**:

  * **filter**: Optional. Filter movies by specific fields and values. Example:

    * `?filter=genre:Action` – Filters movies by genre.
    * `?filter=rating:9.0` – Filters movies by rating.
    * You can combine multiple filters: `?filter=genre:Action&filter=rating:9.0`.
  * **sort**: Optional. Sort the movies based on a field. Example:

    * `?sort=price` – Sorts movies by price in ascending order (default).
    * `?sort=-price` – Sorts movies by price in descending order.
    * Multiple sorting criteria can be used, such as `?sort=price,-releaseYear`.

* **Response (Success)**:

  ```json
  {
    "count": 2,
    "movies": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "movieId": "MOV-123456",
        "title": "Inception",
        "director": "Christopher Nolan",
        "genre": "Science Fiction",
        "releaseYear": 2010,
        "rating": 8.8,
        "price": 19.99,
        "createdAt": "2024-01-15T10:30:00.000Z"
      },
      {
        "_id": "507f1f77bcf86cd799439012",
        "movieId": "MOV-123457",
        "title": "The Dark Knight",
        "director": "Christopher Nolan",
        "genre": "Action",
        "releaseYear": 2008,
        "rating": 9.0,
        "price": 24.99,
        "createdAt": "2024-01-16T11:00:00.000Z"
      }
    ]
  }
  ```

* **Response (Error - Invalid Filter/Sort)**:

  ```json
  {
    "message": "Invalid filter or sort parameter"
  }
  ```

#### **3. GET `/movies/:movieId`** - Get a Single Movie by `movieId`

* **Description**: Retrieves a movie by its unique `movieId`.

* **Request**:

  ```
  GET /movies/MOV-123456
  ```

* **Response (Success)**:

  ```json
  {
    "_id": "507f1f77bcf86cd799439011",
    "movieId": "MOV-123456",
    "title": "Inception",
    "director": "Christopher Nolan",
    "genre": "Science Fiction",
    "releaseYear": 2010,
    "rating": 8.8,
    "price": 19.99,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
  ```

* **Response (Error - Movie Not Found)**:

  ```json
  {
    "message": "Movie not found"
  }
  ```

#### **4. PUT `/movies/:movieId`** - Update Movie Details

* **Description**: Updates an existing movie's details.

* **Request Body**:

  ```json
  {
    "title": "Inception (Updated)",
    "director": "Christopher Nolan",
    "genre": "Science Fiction",
    "releaseYear": 2010,
    "rating": 9.0,
    "price": 22.99
  }
  ```

* **Response (Success)**:

  ```json
  {
    "_id": "507f1f77bcf86cd799439011",
    "movieId": "MOV-123456",
    "title": "Inception (Updated)",
    "director": "Christopher Nolan",
    "genre": "Science Fiction",
    "releaseYear": 2010,
    "rating": 9.0,
    "price": 22.99,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
  ```

* **Response (Error - Movie Not Found)**:

  ```json
  {
    "message": "Movie not found"
  }
  ```

#### **5. DELETE `/movies/:movieId`** - Delete a Movie

* **Description**: Deletes a movie by its unique `movieId`.

* **Request**:

  ```
  DELETE /movies/MOV-123456
  ```

* **Response (Success)**:

  ```json
  {
    "message": "Movie deleted successfully"
  }
  ```

* **Response (Error - Movie Not Found)**:

  ```json
  {
    "message": "Movie not found"
  }
  ```

---

### **Folder Structure**

```
app/
├── server.js              
├── .env                   
├── models/
│   └── Movie.js           
├── controllers/
│   └── movieController.js 
└── routes/
    └── movieRoutes.js     
```

<MultiLineNote>

- Export the express instance using the default export syntax.

- Follow the exact folder structure and file names as specified to ensure consistency.

- Implement the exact API endpoints mentioned in the description.

- The server must run on port 3000 as specified.

- Use the exact database name provided in the requirements (e.g., authentication_system_db).

Any deviation from the specified paths, endpoints, port, or database name will lead to test case failures.
</MultiLineNote>
