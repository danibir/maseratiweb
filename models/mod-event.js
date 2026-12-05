const mongoose = require("mongoose")
const Schema = mongoose.Schema
const db = require('../handlers/connectDb.js')

const eventSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    date: {
      type: Date,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    category: {
      type: String,
      default: ""
    },

    tags: [{
      type: String
    }],

    host: {
      type: String,
      default: ""
    },

    location: {
      venue: {
        type: String,
        default: ""
      }, // e.g. "Autovia", "NSK"

      address: {
        type: String,
        default: ""
      }, // e.g. "Rudssletta 52"

      city: {
        type: String,
        default: ""
      }, // e.g. "Ytre Enebakk"

      postalCode: {
        type: String,
        default: ""
      } // e.g. "1351"
    },

    infoUrl: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
)


const Events = db.mainDb.model('Events', eventSchema, 'events')
module.exports = Events