import { supabase } from './supabase';

// All reads and writes for notes and boards. Row level security already limits
// every query to the signed-in user's own rows, so no user filter is needed here.
// Rows are mapped to the shape the components used with the old AWS API.

const toNote = row => ({
  id: row.id,
  title: row.title,
  body: row.body,
  label: row.labels || [],
  boardid: row.board_id,
  created: new Date(row.updated_at).getTime()
});

const toBoard = row => ({
  id: row.id,
  title: row.title,
  timestamp: new Date(row.created_at).getTime()
});

async function run(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export const listNotes = async () =>
  (await run(
    supabase
      .from('notes')
      .select('*')
      .is('board_id', null)
      .order('updated_at', { ascending: false })
  )).map(toNote);

export const listBoardNotes = async boardId =>
  (await run(
    supabase
      .from('notes')
      .select('*')
      .eq('board_id', boardId)
      .order('updated_at', { ascending: false })
  )).map(toNote);

export const getNote = async id => {
  const row = await run(supabase.from('notes').select('*').eq('id', id).maybeSingle());
  return row ? toNote(row) : null;
};

export const createNote = ({ title, body, label, boardid }) =>
  run(
    supabase.from('notes').insert({
      title,
      body,
      labels: label || [],
      board_id: boardid || null
    })
  );

export const updateNote = (id, { title, body, label }) =>
  run(supabase.from('notes').update({ title, body, labels: label || [] }).eq('id', id));

export const deleteNote = id => run(supabase.from('notes').delete().eq('id', id));

export const listBoards = async () =>
  (await run(
    supabase.from('boards').select('*').order('created_at', { ascending: false })
  )).map(toBoard);

export const getBoard = async id => {
  const row = await run(supabase.from('boards').select('*').eq('id', id).maybeSingle());
  return row ? toBoard(row) : null;
};

export const createBoard = async title =>
  toBoard(await run(supabase.from('boards').insert({ title }).select().single()));

export const deleteBoard = id => run(supabase.from('boards').delete().eq('id', id));
