#!/bin/bash

# EcoCollab Setup Script
# This script sets up the EcoCollab project with all dependencies and configuration

echo "🌍 EcoCollab Setup Script"
echo "=========================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        print_success "Node.js is installed: $NODE_VERSION"
        
        # Check if version is 18 or higher
        NODE_MAJOR=$(echo $NODE_VERSION | sed 's/v\([0-9]*\).*/\1/')
        if [ "$NODE_MAJOR" -lt 18 ]; then
            print_warning "Node.js version should be 18 or higher for best compatibility"
        fi
    else
        print_error "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
        exit 1
    fi
}

# Check if npm is installed
check_npm() {
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm --version)
        print_success "npm is installed: $NPM_VERSION"
    else
        print_error "npm is not installed. Please install npm"
        exit 1
    fi
}

# Setup environment files
setup_env() {
    print_status "Setting up environment files..."
    
    # Backend environment
    if [ ! -f "backend/.env" ]; then
        if [ -f "backend/.env.example" ]; then
            cp backend/.env.example backend/.env
            print_success "Created backend/.env from example"
        else
            print_warning "backend/.env.example not found"
        fi
    else
        print_success "backend/.env already exists"
    fi
    
    # Frontend environment
    if [ ! -f ".env.local" ]; then
        if [ -f "frontend/.env.local.example" ]; then
            cp frontend/.env.local.example .env.local
            print_success "Created .env.local from example"
        else
            print_warning "frontend/.env.local.example not found"
        fi
    else
        print_success ".env.local already exists"
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Install backend dependencies
    print_status "Installing backend dependencies..."
    cd backend
    if npm install; then
        print_success "Backend dependencies installed"
    else
        print_error "Failed to install backend dependencies"
        exit 1
    fi
    cd ..
    
    # Install frontend dependencies
    print_status "Installing frontend/root dependencies..."
    if npm install; then
        print_success "Frontend dependencies installed"
    else
        print_error "Failed to install frontend dependencies"
        exit 1
    fi
}

# Test AI Assistant
test_ai() {
    print_status "Testing AI Assistant..."
    if [ -f "test-ai-assistant.js" ]; then
        if node test-ai-assistant.js; then
            print_success "AI Assistant test completed"
        else
            print_warning "AI Assistant test had issues (check output above)"
        fi
    else
        print_warning "AI test script not found"
    fi
}

# Create startup scripts
create_scripts() {
    print_status "Creating startup scripts..."
    
    # Create start-backend script
    cat > start-backend.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting EcoCollab Backend..."
cd backend
npm run dev
EOF
    chmod +x start-backend.sh
    
    # Create start-frontend script
    cat > start-frontend.sh << 'EOF'
#!/bin/bash
echo "🌐 Starting EcoCollab Frontend..."
npm run dev
EOF
    chmod +x start-frontend.sh
    
    # Create start-all script
    cat > start-all.sh << 'EOF'
#!/bin/bash
echo "🌍 Starting EcoCollab (Frontend + Backend)..."
echo "Opening two terminal windows..."

# For macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e 'tell application "Terminal" to do script "cd \"'$(pwd)'\" && ./start-backend.sh"'
    osascript -e 'tell application "Terminal" to do script "cd \"'$(pwd)'\" && ./start-frontend.sh"'
# For Linux with gnome-terminal
elif command -v gnome-terminal &> /dev/null; then
    gnome-terminal --title="Backend" -- bash -c "cd $(pwd) && ./start-backend.sh; exec bash"
    gnome-terminal --title="Frontend" -- bash -c "cd $(pwd) && ./start-frontend.sh; exec bash"
# For Windows Git Bash
elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    start "Backend" bash -c "cd $(pwd) && ./start-backend.sh"
    start "Frontend" bash -c "cd $(pwd) && ./start-frontend.sh"
else
    echo "Manual startup required:"
    echo "Terminal 1: ./start-backend.sh"
    echo "Terminal 2: ./start-frontend.sh"
fi
EOF
    chmod +x start-all.sh
    
    print_success "Created startup scripts: start-backend.sh, start-frontend.sh, start-all.sh"
}

# Main setup process
main() {
    echo ""
    print_status "Starting EcoCollab setup..."
    echo ""
    
    # Step 1: Check prerequisites
    print_status "Step 1: Checking prerequisites..."
    check_node
    check_npm
    echo ""
    
    # Step 2: Setup environment
    print_status "Step 2: Setting up environment files..."
    setup_env
    echo ""
    
    # Step 3: Install dependencies
    print_status "Step 3: Installing dependencies..."
    install_dependencies
    echo ""
    
    # Step 4: Test AI Assistant
    print_status "Step 4: Testing AI Assistant..."
    test_ai
    echo ""
    
    # Step 5: Create scripts
    print_status "Step 5: Creating startup scripts..."
    create_scripts
    echo ""
    
    # Success message
    print_success "🎉 EcoCollab setup completed successfully!"
    echo ""
    echo "📚 Next steps:"
    echo "  1. Review the README-USAGE.md file for detailed instructions"
    echo "  2. Start the application:"
    echo "     • Easy way: ./start-all.sh"
    echo "     • Manual way:"
    echo "       - Terminal 1: ./start-backend.sh"
    echo "       - Terminal 2: ./start-frontend.sh"
    echo "  3. Open http://localhost:3000 in your browser"
    echo ""
    echo "🤖 The AI Assistant is configured and ready to use!"
    echo "🌍 Look for the floating AI button in the bottom-right corner"
    echo ""
    print_success "Happy climate coding! 🌱"
}

# Run main function
main
