import appError from "../utils/appError.js";
import chalk from "chalk";

async function errorHandling(err, req, res, next) {
  err.statusCode = err.statusCode || 500;

  if (err instanceof appError) {
    console.log(chalk.yellow.bold(" Handled App Error:"));
    console.log(chalk.blue(`Message: ${err.message}`));
    console.log(chalk.red(`Status: ${err.statusCode}`));
  } else {
    console.log(chalk.red.bold(" Unknown Error:"));
    console.error(err); // use console.error for stack traces
  }

  res.status(err.statusCode).json({
    message: err instanceof appError ? err.message : "Something Went Wrong",
    status: err.statusCode,
  });
}

export default errorHandling;
