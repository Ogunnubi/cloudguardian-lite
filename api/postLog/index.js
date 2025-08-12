module.exports = async function (context, req) {
  context.log('POST log received');

  if (req.body) {
    context.res = {
      status: 200,
      body: { message: 'Log received successfully', data: req.body }
    };
  } else {
    context.res = {
      status: 400,
      body: { error: 'No log data received' }
    };
  }
};
