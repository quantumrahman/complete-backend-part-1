import express from 'express';

const app = express();

app.use(express.json());

const notes = [];

app.post('/notes', (req, res) => {
    const note = req.body;

    notes.push(note);
    res.status(201).json({
        success: true,
        message: 'note create successfully.',
    });
});

app.get('/notes', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'notes coming soon.',
        data: notes,
    });
});

app.patch('/notes/:idx', (req, res) => {
    const idx = req.params.idx;
    const data = req.body;

    notes[idx].title = data.title;
    notes[idx].description = data.description;

    res.status(200).json({
        success: true,
        message: 'note update successfully.',
        data: notes[idx],
    });
});

app.delete('/notes/:idx', (req, res) => {
    const idx = req.params.idx;

    delete notes[idx];
    res.status(200).json({
        success: true,
        message: 'note delete successfully.',
        data: notes,
    });
});

export default app;
