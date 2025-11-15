# PPT Editor - Interactive Presentation Creator

A modern, web-based presentation editor built with Next.js, React, Redux, and Fabric.js. Create beautiful presentations with an intuitive interface and powerful editing tools.

## ✨ Features

### 🎨 **Canvas Editor**
- **Interactive Canvas**: 960x540 pixel canvas with real-time editing
- **Multiple Tools**: Text, shapes (rectangle, circle, line), and images
- **Object Manipulation**: Select, move, resize, and delete objects
- **Real-time Updates**: Changes are automatically saved to slides

### 🛠️ **Toolbar**
- **Drawing Tools**: Select, Text, Rectangle, Circle, Line, Image
- **Action Buttons**: Undo, Redo, Clear Canvas
- **Image Support**: Upload local images or add from URLs
- **Presentation Mode**: Fullscreen presentation viewing

### 📱 **Slide Management**
- **Slide Thumbnails**: Visual preview of all slides
- **Add/Remove Slides**: Create new slides or delete existing ones
- **Slide Navigation**: Click to switch between slides
- **Drag & Drop**: Reorder slides (coming soon)

### 💾 **File Operations**
- **Save/Load**: Save presentations as JSON files
- **Export Options**: HTML and Markdown export
- **New Presentation**: Start fresh with a clean slate
- **File Compatibility**: Load previously saved presentations

### 🎬 **Presentation Mode**
- **Fullscreen View**: Present your slides in fullscreen
- **Keyboard Navigation**: Arrow keys, spacebar, home/end
- **Slide Counter**: See current slide position
- **Exit Controls**: Easy exit with ESC key

### ⚙️ **Properties Panel**
- **Object Editing**: Modify colors, sizes, fonts, and more
- **Real-time Updates**: Changes apply immediately
- **Context-Aware**: Shows relevant properties for selected objects

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd ppt-editor

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

## 📖 Usage Guide

### Creating Your First Presentation

1. **Start with a Blank Slide**: The editor opens with an empty slide
2. **Choose a Tool**: Select from the toolbar (text, shapes, etc.)
3. **Add Content**: Click on the canvas to place objects
4. **Edit Properties**: Select objects to modify their properties
5. **Add More Slides**: Use the "Add Slide" button in the sidebar

### Using the Tools

#### Text Tool
- Click the text tool (T) then click on canvas
- Type your text
- Use the properties panel to change font, size, color

#### Shape Tools
- **Rectangle**: Creates rectangular shapes
- **Circle**: Creates circular shapes  
- **Line**: Creates straight lines
- Click the tool, then click on canvas to place

#### Image Tool
- Upload local images or paste image URLs
- Images are automatically scaled and positioned

### Managing Slides

- **Add Slide**: Click the "+" button in the slide sidebar
- **Delete Slide**: Use the trash icon on individual slides
- **Navigate**: Click on slide thumbnails to switch
- **Reorder**: Drag and drop slides (coming soon)

### Presentation Mode

- Click the "Present" button (🎬) in the toolbar
- Use arrow keys or spacebar to navigate
- Press ESC to exit presentation mode

### Saving and Loading

- **Save**: Click "Save JSON" to download your presentation
- **Load**: Click "Load JSON" to open a saved file
- **Export**: Use HTML or Markdown export for sharing

## ⌨️ Keyboard Shortcuts

### Editor Mode
- `Delete/Backspace`: Delete selected object
- `Ctrl+C`: Copy selected object
- `Ctrl+V`: Paste copied object
- `Click + Drag`: Select multiple objects

### Presentation Mode
- `→` or `Space`: Next slide
- `←`: Previous slide
- `Home`: First slide
- `End`: Last slide
- `ESC`: Exit presentation mode

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **State Management**: Redux Toolkit
- **Canvas Library**: Fabric.js
- **Styling**: Tailwind CSS
- **Build Tool**: Turbopack

### Project Structure
```
src/
├── app/                 # Next.js app router
├── components/          # React components
│   ├── CanvasEditor.tsx    # Main canvas component
│   ├── Toolbar.tsx         # Tool selection toolbar
│   ├── SlideThumbnails.tsx # Slide management
│   ├── SaveLoad.tsx        # File operations
│   ├── PropertiesPanel.tsx # Object properties
│   └── PresentationMode.tsx # Fullscreen mode
├── store/              # Redux store
│   └── slices/         # Redux slices
└── types/              # TypeScript definitions
```

### State Management
- **Slides Slice**: Manages presentation slides and canvas data
- **UI Slice**: Handles tool selection and UI state
- **Redux Store**: Centralized state management

## 🔧 Development

### Adding New Tools
1. Add tool type to `Tool` union in `uiSlice.ts`
2. Add tool definition to `tools` array in `Toolbar.tsx`
3. Implement tool logic in `CanvasEditor.tsx`
4. Add tool-specific properties to `PropertiesPanel.tsx`

### Adding New Object Types
1. Extend Fabric.js type definitions in `fabric.d.ts`
2. Add object creation logic in `CanvasEditor.tsx`
3. Update properties panel for new object types

### Styling
- Uses Tailwind CSS for consistent styling
- Responsive design with mobile considerations
- Dark/light theme support (coming soon)

## 🐛 Troubleshooting

### Common Issues

**Canvas Not Loading**
- Check browser console for errors
- Ensure Fabric.js is properly imported
- Try refreshing the page

**Objects Not Appearing**
- Verify tool is selected
- Check if canvas is ready (loading indicator)
- Ensure click events are working

**Save/Load Issues**
- Check file format (must be JSON)
- Verify file permissions
- Try different browser

### Performance Tips
- Limit number of objects per slide
- Use appropriate image sizes
- Close unused browser tabs

## 🚧 Roadmap

### Upcoming Features
- [ ] Slide reordering with drag & drop
- [ ] Undo/Redo functionality
- [ ] Templates and themes
- [ ] Collaboration features
- [ ] PowerPoint import/export
- [ ] Animations and transitions
- [ ] Mobile app version

### Known Limitations
- No real-time collaboration yet
- Limited animation support
- No audio/video embedding
- Browser compatibility varies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Fabric.js](http://fabricjs.com/) - Canvas library
- [Next.js](https://nextjs.org/) - React framework
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

---

**Happy Presenting! 🎉**

For support or questions, please open an issue on GitHub.
