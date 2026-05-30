import chalk from 'chalk';
import app from './src/app.js';

app.listen(5513, () => {
    console.log(chalk.red('server running on http://localhost:5513'));
});
