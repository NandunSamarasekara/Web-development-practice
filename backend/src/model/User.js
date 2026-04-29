const mongoose = require('mongoose');
const Counter = require('./Counter');

const userSchema = mongoose.Schema({
    "OrgId" : {
            type: Number,
            unique: true
        },
    "firstName" : {
            type: String,
            required: [true, 'First Name is required']
        }, 
    "lastName": {
            type : String,
        }, 
    "DoB" : {
            type: Date,
        },
    "phoneNumber" : {
            type: String
        },
    "email" : {
            type: String,
            required: [true, 'Email is required']
        },
    "password" : {
            type: String,
            required: [true, 'Password is required']
        }
});

userSchema.pre('save', async function() {
    const doc = this;
    if (doc.isNew) {
        try {
            const counter = await Counter.findOneAndUpdate(
                { id: 'orgId' },
                { $inc: { seq: 1 } },
                { returnDocument: 'after', upsert: true } 
            );
            doc.OrgId = counter.seq;
        } catch (error) {
            throw error; 
        }
    }
});

module.exports = mongoose.model('User', userSchema);