// creates main admin directly in the db.
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/user.cjs');

// credentials
const email = 'admin@school.com';
const password = 'Password#123';

mongoose.connect('mongodb://localhost:27017/schoolDb')
  .then(() => User.findOne({ email: email }))
  .then((existing) => {
    if (existing) {
      console.log('An admin with this email already exists, nothing to do.');
      return null;
    }
    return bcrypt.hash(password, 10).then((hashedPassword) => {
      const admin = new User({
        firstName: 'School',
        lastName: 'Admin',
        email: email,
        password: hashedPassword,
        role: 'admin',
        status: 'active',
      });
      return admin.save();
    });
  })
  .then((saved) => {
    if (saved) console.log('Admin created with id:', saved._id.toString());
  })
  .catch((err) => console.log('err > ', err.message))
  .finally(() => mongoose.disconnect());