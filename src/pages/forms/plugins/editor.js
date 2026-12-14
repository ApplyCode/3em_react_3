import { useState } from 'react';

// material-ui
import { Grid, TextField } from '@mui/material';

// project imports
import MainCard from 'components/MainCard';

// ==============================|| PLUGINS - EDITOR ||============================== //

const Editor = () => {
  const [draftText, setDraftText] = useState('');
  const [quillText, setQuillText] = useState('');

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <MainCard title="Simple editor">
          <TextField
            fullWidth
            multiline
            minRows={8}
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            placeholder="Write content here"
          />
        </MainCard>
      </Grid>
      <Grid item xs={12}>
        <MainCard title="Notes">
          <TextField
            fullWidth
            multiline
            minRows={8}
            value={quillText}
            onChange={(event) => setQuillText(event.target.value)}
            placeholder="Additional notes"
          />
        </MainCard>
      </Grid>
    </Grid>
  );
};

export default Editor;
