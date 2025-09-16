# Browser Extensions Manager UI

A modern, responsive web application for managing browser extensions with an intuitive interface and clean design. This project is part of a Frontend Mentor challenge that showcases modern frontend development practices.

![Browser Extensions Manager UI](./assets/images/favicon-32x32.png)

## 🚀 Features

- **📋 Extension Management Dashboard**: View all your browser extensions in a clean, organized grid layout
- **🔍 Smart Filtering System**: Filter extensions by status (All, Active, Inactive) with real-time updates
- **🌙 Dark/Light Theme Toggle**: Built-in theme switcher for user preference
- **⚡ Interactive Controls**: Toggle switches to activate/deactivate extensions and remove buttons
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean interface with smooth animations and hover effects

## 🛠️ Technology Stack

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with custom properties and Flexbox
- **Vanilla JavaScript** - Dynamic functionality and DOM manipulation
- **JSON** - Data source for extension information
- **SVG** - Scalable vector icons
- **Noto Sans** - Custom font family

## 📂 Project Structure

```
browser-extensions-manager-ui-main/
├── index.html                 # Main HTML file
├── data.json                 # Extension data source
├── README.md                 # Project documentation
└── assets/
    ├── fonts/                # Noto Sans font files
    │   ├── NotoSans-VariableFont_wdth,wght.ttf
    │   ├── NotoSans-Italic-VariableFont_wdth,wght.ttf
    │   └── static/
    │       ├── NotoSans-Regular.ttf
    │       ├── NotoSans-Medium.ttf
    │       └── NotoSans-Bold.ttf
    ├── images/               # Icons and logos
    │   ├── favicon-32x32.png
    │   ├── icon-moon.svg
    │   ├── icon-sun.svg
    │   ├── logo.svg
    │   └── logo-*.svg        # Extension logos
    ├── script/               # JavaScript files
    │   ├── app.js           # Main application logic
    │   └── theme.js         # Theme management
    └── style/
        └── style.css        # Main stylesheet
```

## 🎯 Extensions Included

The application showcases 12 developer-focused browser extensions:


## 🚦 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/browser-extensions-manager-ui.git
   cd browser-extensions-manager-ui
   ```

   

2. **View the application**
   - Simply open `index.html` in your web browser
   - Using Live Server (VS Code extension)
   - Right-click on index.html and select "Open with Live Server"
## 💻 Usage

### Filtering Extensions
- Click on **All** to view all extensions
- Click on **Active** to view only enabled extensions
- Click on **Inactive** to view only disabled extensions

### Managing Extensions
- Use the toggle switch to activate/deactivate extensions
- Click the **Remove** button to remove an extension from the list
- Click the theme toggle (moon/sun icon) to switch between dark and light themes

### Theme Switching
The application supports both light and dark themes:
- **Light Theme**: Default theme with bright background
- **Dark Theme**: Dark background for reduced eye strain

## 🎨 Customization

### Adding New Extensions
Edit the `data.json` file to add new extensions:

```json
{
  "logo": "./assets/images/logo-your-extension.svg",
  "name": "Your Extension Name",
  "description": "Description of what your extension does.",
  "isActive": true
}
```

### Styling
Modify `assets/style/style.css` to customize:
- Color schemes
- Typography
- Layout spacing
- Animation effects

### Functionality
Extend `assets/script/app.js` to add:
- New filtering options
- Additional extension management features
- Enhanced interactions

## 🌟 Key Features Explained

### Dynamic Filtering
The application uses JavaScript to filter extensions in real-time based on their `isActive` status, providing immediate visual feedback.

### Theme Management
A separate theme module (`theme.js`) handles the dark/light mode toggle, storing user preferences and applying appropriate styles.

### Responsive Design
The CSS uses modern layout techniques including Flexbox and CSS Grid to ensure the interface works seamlessly across all device sizes.


## 🎯 Frontend Mentor

This project is based on a Frontend Mentor challenge. Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## 🙏 Acknowledgments

- **Frontend Mentor** for the design inspiration and challenge
- **Google Fonts** for the Noto Sans font family
- **SVG icons** for the beautiful vector graphics
- **Community** for feedback and suggestions

## 📧 Contact

For questions or suggestions, please open an issue on GitHub or contact the maintainer.

---

**Built with ❤️ by abdullah awad**