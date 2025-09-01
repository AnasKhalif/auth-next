import "dotenv/config";
import connectDb from "./config/database.js";
import { User, Corporate } from "./models/User.js";
import ItemType from "./models/ItemType.js";
import Room from "./models/Room.js";
import Item from "./models/Item.js";
import InTransaction from "./models/InTransaction.js";
import { v4 as uuidv4 } from "uuid";

const seedData = async () => {
  try {
    await connectDb();
    console.log("Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await ItemType.deleteMany({});
    await Room.deleteMany({});
    await Item.deleteMany({});
    await InTransaction.deleteMany({});

    console.log("Cleared existing data");

    // Create Corporate data
    const corporateData = {
      corporate_id: "70f092bd64341ae62090fb7330e9e131",
      code: "MCP",
      name: "SONS CORPs",
      address: "456 Corporate Blvd, Business City, USA",
      phone: "",
    };

    // Create sample user
    const user = new User({
      user_id: "94927b7ca608e88d7976316cd17b7661",
      name: "Son",
      email: "sons@gmail.com",
      password: "1234512345",
      phone: null,
      type: "CLIENT",
      division_id: "1",
      level: "ADMIN",
      corporates: corporateData,
    });

    await user.save();
    console.log("User created");

    // Create sample item types
    const itemTypes = [
      {
        item_type_id: "77484cc7d34c5d00d19428282b5f861d",
        name: "Selimut",
        size: "",
        color: "",
        weight: 1000,
        medical_type: "NON_MEDICAL",
        specs: "Korden korden gorden",
        corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
        created_by: "ee0083e5128452d738fade999f93e183",
        updated_by: "ee0083e5128452d738fade999f93e183",
        deleted: "NO",
        corporates: {
          corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
          name: "MIKE CORPs",
          code: "MCP",
        },
      },
      {
        item_type_id: "b15cec40ffe51e7c35667df72b9011be",
        name: "Korden",
        size: "",
        color: "",
        weight: 800,
        medical_type: "MEDICAL",
        specs: "Korden medis berkualitas tinggi",
        corporate_id: "70f092bd64341ae62090fb7330e9e131",
        created_by: "94927b7ca608e88d7976316cd17b7661",
        updated_by: "94927b7ca608e88d7976316cd17b7661",
        deleted: "NO",
        corporates: {
          corporate_id: "70f092bd64341ae62090fb7330e9e131",
          name: "SONS CORPs",
          code: "MCP",
        },
      },
    ];

    await ItemType.insertMany(itemTypes);
    console.log("Item types created");

    // Create sample rooms
    const rooms = [
      {
        room_id: "098e85570d8723ebe7ddf8532f69517a",
        name: "R. Anaconda",
        code: "ANC",
        status: "ACTIVE",
        corporates: {
          corporate_id: "70f092bd64341ae62090fb7330e9e131",
          name: "SONS CORPs",
          code: "MCP",
        },
      },
      {
        room_id: "73b956cae3f11d880909f715e6135ef9",
        name: "R. Sanca",
        code: "SNC",
        status: "ACTIVE",
        corporates: {
          corporate_id: "70f092bd64341ae62090fb7330e9e131",
          name: "SONS CORPs",
          code: "MCP",
        },
      },
    ];

    await Room.insertMany(rooms);
    console.log("Rooms created");

    // Create sample items
    const items = [
      {
        item_id: "3570000000006",
        item_type_id: "b15cec40ffe51e7c35667df72b9011be",
        room_id: "73b956cae3f11d880909f715e6135ef9",
        status: "REGISTERED",
        corporate_id: "70f092bd64341ae62090fb7330e9e131",
        created_by: "94927b7ca608e88d7976316cd17b7661",
        updated_by: "94927b7ca608e88d7976316cd17b7661",
        last_status: "REGISTERED",
        wash_count: 0,
        deleted: false,
        vendor_id: null,
        procurement_date: new Date("2025-03-18T06:43:45.000Z"),
        description: null,
        reff_id: null,
        item_types: {
          item_type_id: "b15cec40ffe51e7c35667df72b9011be",
          name: "Korden",
          medical_type: "MEDICAL",
        },
        rooms: {
          room_id: "73b956cae3f11d880909f715e6135ef9",
          name: "R. Sanca",
        },
        corporates: {
          corporate_id: "70f092bd64341ae62090fb7330e9e131",
          name: "SONS CORPs",
          code: "MCP",
        },
        vendors: null,
      },
      {
        item_id: "3570000000007",
        item_type_id: "b15cec40ffe51e7c35667df72b9011be",
        room_id: "73b956cae3f11d880909f715e6135ef9",
        status: "REGISTERED",
        corporate_id: "70f092bd64341ae62090fb7330e9e131",
        created_by: "94927b7ca608e88d7976316cd17b7661",
        updated_by: "94927b7ca608e88d7976316cd17b7661",
        last_status: "REGISTERED",
        wash_count: 0,
        deleted: false,
        vendor_id: null,
        procurement_date: new Date("2025-03-18T06:43:45.000Z"),
        description: null,
        reff_id: null,
        item_types: {
          item_type_id: "b15cec40ffe51e7c35667df72b9011be",
          name: "Korden",
          medical_type: "MEDICAL",
        },
        rooms: {
          room_id: "73b956cae3f11d880909f715e6135ef9",
          name: "R. Sanca",
        },
        corporates: {
          corporate_id: "70f092bd64341ae62090fb7330e9e131",
          name: "SONS CORPs",
          code: "MCP",
        },
        vendors: null,
      },
      {
        item_id: "500000000001",
        item_type_id: "77484cc7d34c5d00d19428282b5f861d",
        room_id: "098e85570d8723ebe7ddf8532f69517a",
        status: "USED",
        corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
        created_by: "ee0083e5128452d738fade999f93e183",
        updated_by: "ee0083e5128452d738fade999f93e183",
        last_status: "STORED",
        wash_count: 2,
        deleted: false,
        vendor_id: null,
        procurement_date: new Date("2025-01-25T07:45:05.000Z"),
        description: null,
        reff_id: null,
        item_types: {
          item_type_id: "77484cc7d34c5d00d19428282b5f861d",
          name: "Selimut",
          medical_type: "NON_MEDICAL",
        },
        rooms: {
          room_id: "098e85570d8723ebe7ddf8532f69517a",
          name: "R. Anaconda",
        },
        corporates: {
          corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
          name: "MIKE CORPs",
          code: "MCP",
        },
        vendors: null,
      },
    ];

    await Item.insertMany(items);
    console.log("Items created");

    // Create sample transaction
    const transaction = new InTransaction({
      in_transaction_id: "662b74282cf777abd07af00b050dc57b",
      code: "IN-MCP202501-0001",
      transaction_date: new Date("2025-01-25T00:00:00.000Z"),
      total_qty: 2,
      wash_type: "NORMAL",
      infectious_type: "NON_INFECTIOUS",
      total_weight: 0,
      total_weight_scales: 0,
      status: "PENDING",
      created_by: "ee0083e5128452d738fade999f93e183",
      updated_by: "ee0083e5128452d738fade999f93e183",
      corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
      deleted: "NO",
      corporates: {
        corporate_id: "164fa5a1b8656ef714e4c2e61f41a16c",
        code: "MCP",
        name: "MIKE CORPs",
      },
      details: [{ item_id: "500000000001" }, { item_id: "500000000002" }],
    });

    await transaction.save();
    console.log("Transaction created");

    console.log("✅ All sample data has been seeded successfully!");
    console.log("📝 Test credentials:");
    console.log("   Email: sons@gmail.com");
    console.log("   Password: 1234512345");
  } catch (error) {
    console.error("❌ Error seeding data:", error);
  } finally {
    process.exit(0);
  }
};

seedData();
