#!/bin/bash

echo "Creating PostgreSQL database for Task Manager..."
echo ""

# Create database
sudo -u postgres psql -c "CREATE DATABASE taskmanager;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ Database 'taskmanager' created successfully"
else
    echo "⚠️  Database might already exist, continuing..."
fi

# Set password (if not already set)
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'postgres';" 2>/dev/null

# Verify database exists
echo ""
echo "Verifying database setup..."
sudo -u postgres psql -d taskmanager -c "SELECT 'Database connection successful!' as status;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "You can now start the backend with:"
    echo "  cd backend"
    echo "  mvn spring-boot:run"
else
    echo "❌ Database setup failed. Please check PostgreSQL is running and try again."
fi

