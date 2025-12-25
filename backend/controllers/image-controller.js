import grid from 'gridfs-stream';
import mongoose from 'mongoose';

const url = 'http://localhost:8000';


let gfs, gridfsBucket;
const conn = mongoose.connection;
conn.once('open', () => {
    gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, {
        bucketName: 'photos' // Changed from 'fs' to 'photos' to match upload.js
    });
    gfs = grid(conn.db, mongoose.mongo);
    gfs.collection('photos'); // Changed from 'fs' to 'photos'
});


export const uploadImage = (request, response) => {
    if (!request.file)
        return response.status(404).json("File not found");

    // Return only the filename so frontend/backend can construct URL dynamically
    response.status(200).json(request.file.filename);
}

export const getImage = async (request, response) => {
    try {
        const file = await gfs.files.findOne({ filename: request.params.filename });
        // const readStream = gfs.createReadStream(file.filename);
        // readStream.pipe(response);
        const readStream = gridfsBucket.openDownloadStream(file._id);
        readStream.pipe(response);
    } catch (error) {
        response.status(500).json({ msg: error.message });
    }
}