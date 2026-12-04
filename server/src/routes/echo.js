import express from 'express';
const echoRouter = express.Router();

const isNonEmptyString = (val) => typeof val === 'string' && val.trim().length > 0;
echoRouter.post('/', (req,res) => {
  const {name, message} = req.body || {};
    if(!isNonEmptyString(name) || !isNonEmptyString(message)){
        return res.status(422).json({
            error: 'validation failed',
            missing: [
                !isNonEmptyString(name) && 'name',
                !isNonEmptyString(message) && 'message'
            ].filter(Boolean)
        });
    }
     res.status(200).json({message: 'thanks for your message'});
});

export { echoRouter }