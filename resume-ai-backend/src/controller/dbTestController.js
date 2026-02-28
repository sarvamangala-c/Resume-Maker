import User from "../models/User.js";
import mongoose from "mongoose";

// Create test user and save to database
export const createTestUser = async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(500).json({
        success: false,
        message: "Database not connected",
        connectionState: mongoose.connection.readyState
      });
    }

    // Create a test user
    const testUser = new User({
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@test.com",
      phone: "1234567890",
      password: "password123"
    });

    const savedUser = await testUser.save();

    res.status(201).json({
      success: true,
      message: "Test user created successfully in MongoDB!",
      user: {
        id: savedUser._id,
        firstName: savedUser.firstName,
        lastName: savedUser.lastName,
        email: savedUser.email,
        createdAt: savedUser.createdAt
      },
      database: {
        name: mongoose.connection.db.databaseName,
        host: mongoose.connection.host,
        port: mongoose.connection.port
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating user",
      error: error.message,
      connectionState: mongoose.connection.readyState
    });
  }
};

// Get all users from database
export const getAllUsers = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(500).json({
        success: false,
        message: "Database not connected"
      });
    }

    const users = await User.find().select("-password");
    
    res.status(200).json({
      success: true,
      message: "Users retrieved from MongoDB",
      count: users.length,
      users: users,
      database: {
        name: mongoose.connection.db.databaseName,
        host: mongoose.connection.host,
        connected: mongoose.connection.readyState === 1
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving users",
      error: error.message
    });
  }
};

// Check database connection status
export const checkDbStatus = (req, res) => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  res.status(200).json({
    success: true,
    database: {
      state: states[mongoose.connection.readyState],
      stateCode: mongoose.connection.readyState,
      name: mongoose.connection.db?.databaseName || 'unknown',
      host: mongoose.connection.host || 'unknown',
      collections: mongoose.connection.db ? Object.keys(mongoose.connection.collections) : []
    }
  });
};
