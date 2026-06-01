//  we will use 2 appraoches here 1- using promises 2-try catch

//  db se to baar baar connct karega or hme pta h hme usko try catch me wrap karna padta h almost sabhi conrtollers me to isliye hum ek function  yha bna lenge or ise call kar lenge jha bhi use hoga--

// ------------------using promises----------------------------
const asyncHandler = (requestHandler) => (req, res, next) => {
  Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
};

export { asyncHandler };
// ==========================using try catch==================================
// It helps avoid writing try-catch blocks in every route controller.

// const asyncHandler = () => {}
// const asyncHandler = (func) => () => {}
// const asyncHandler = (func) => async () => {}

// const asyncHandler = (fn) => async (req, res, next) => {
//   try {
//     await fn(req, res, next);
//   } catch (error) {
//     res.status(error.code || 500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
