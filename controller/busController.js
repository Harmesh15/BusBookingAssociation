const Bus = require('../models/bus');
const Booking = require("../models/booking");
const User = require("../models/user")

const addbusEntries = async (req, res) => {
    try {
        const { busNumber,totalSeats,availableSeats } = req.body;

        const bus = Bus.create({
            busNumber: busNumber,
            totalSeats: totalSeats,
            availableSeats:availableSeats
        })

        res.status(201).json("new bus entry Created");
    } catch (error) {
        res.status(500).json({"error":error.message});
    }
}


const getBusBookings = async (req,res)=>{
   
    try{
         const booking = await Booking.findAll({
        
        where:{busId:req.params.id},
        include:{
            model:User,
           attributes:["name","email"]
        }

    })
    res.json(booking);
    }catch(error){
        res.status(500).json({"error":error.message});
      }
}


module.exports = {
    addbusEntries,
    getBusBookings
}