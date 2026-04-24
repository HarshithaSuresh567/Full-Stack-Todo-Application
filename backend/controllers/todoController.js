const { createClient } = require('@supabase/supabase-js');
const { TODO_TABLE } = require('../models/todoModel');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables');
}

const supabase = createClient(supabaseUrl, supabaseKey);

const getTodos = async (req, res, next) => {
  try {
    const { filter = 'all', search = '' } = req.query;

    let query = supabase
      .from(TODO_TABLE)
      .select('id, text, completed, due_date, created_at')
      .order('created_at', { ascending: false });

    if (filter === 'active') {
      query = query.eq('completed', false);
    } else if (filter === 'completed') {
      query = query.eq('completed', true);
    }

    const { data, error } = await query;

    if (error) throw error;

    let filtered = data;
    if (search) {
      filtered = data.filter((item) =>
        item.text.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json(
      filtered.map((item) => ({
        id: item.id,
        text: item.text,
        completed: item.completed || false,
        dueDate: item.due_date,
        createdAt: item.created_at,
      }))
    );
  } catch (err) {
    next(err);
  }
};

const createTodo = async (req, res, next) => {
  try {
    const { text, dueDate } = req.body;

    // Input validation
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Todo text is required and must be a string' });
    }

    if (text.trim().length > 500) {
      return res.status(400).json({ error: 'Todo text cannot exceed 500 characters' });
    }

    const payload = {
      text: text.trim(),
      completed: false,
    };

    if (dueDate) {
      const dueDateTime = new Date(dueDate);
      if (isNaN(dueDateTime.getTime())) {
        return res.status(400).json({ error: 'Invalid due date format' });
      }
      payload.due_date = dueDateTime.toISOString();
    }

    const { data, error } = await supabase
      .from(TODO_TABLE)
      .insert([payload])
      .select('id, text, completed, due_date, created_at')
      .single();

    if (error) throw error;

    res.status(201).json({
      id: data.id,
      text: data.text,
      completed: data.completed || false,
      dueDate: data.due_date,
      createdAt: data.created_at,
    });
  } catch (err) {
    next(err);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text, dueDate } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'Todo ID is required' });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Todo text is required' });
    }

    if (text.trim().length > 500) {
      return res.status(400).json({ error: 'Todo text cannot exceed 500 characters' });
    }

    const payload = { text: text.trim() };

    if (dueDate !== undefined) {
      if (dueDate === null) {
        payload.due_date = null;
      } else {
        const dueDateTime = new Date(dueDate);
        if (isNaN(dueDateTime.getTime())) {
          return res.status(400).json({ error: 'Invalid due date format' });
        }
        payload.due_date = dueDateTime.toISOString();
      }
    }

    const { data, error } = await supabase
      .from(TODO_TABLE)
      .update(payload)
      .eq('id', id)
      .select('id, text, completed, due_date, created_at')
      .single();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({
      id: data.id,
      text: data.text,
      completed: data.completed || false,
      dueDate: data.due_date,
      createdAt: data.created_at,
    });
  } catch (err) {
    next(err);
  }
};

const toggleTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Todo ID is required' });
    }

    // First, get current state
    const { data: currentData, error: fetchError } = await supabase
      .from(TODO_TABLE)
      .select('completed')
      .eq('id', id)
      .single();

    if (fetchError || !currentData) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const newState = !currentData.completed;

    const { data, error } = await supabase
      .from(TODO_TABLE)
      .update({ completed: newState })
      .eq('id', id)
      .select('id, text, completed, due_date, created_at')
      .single();

    if (error) throw error;

    res.json({
      id: data.id,
      text: data.text,
      completed: data.completed || false,
      dueDate: data.due_date,
      createdAt: data.created_at,
    });
  } catch (err) {
    next(err);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Todo ID is required' });
    }

    const { error } = await supabase.from(TODO_TABLE).delete().eq('id', id);

    if (error) throw error;

    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};
