# Custom Dropdown Menu

A sleek and interactive dropdown menu component built with HTML, CSS, and JavaScript. Features smooth animations, hover effects, and social media platform options with icons.

## Features

- **Responsive Design**: Adapts to different screen sizes
- **Smooth Animations**: Rotating arrow animation and hover effects
- **Modern Styling**: Dark theme with rounded corners and shadows
- **Icon Integration**: Uses Remix Icons for social media platforms
- **Interactive**: Click to expand/collapse with visual feedback
- **Customizable**: Easy to modify options and styling

## Demo

The dropdown includes options for popular platforms:
- Twitter
- GitHub
- YouTube
- LinkedIn
- Claude

## Technologies Used

- **HTML5**: Structure and markup
- **CSS3**: Styling, animations, and responsive design
- **JavaScript**: Interactive functionality
- **Remix Icons**: Icon library for social media platforms
- **Google Fonts**: Poppins font family

## File Structure

```
dropdown-menu/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Installation

1. Clone or download the project files
2. Ensure all files are in the same directory
3. Open `index.html` in a web browser

No additional dependencies or build tools required!

## Usage

### Basic Implementation

The dropdown is ready to use out of the box. Simply open `index.html` in your browser.

### Customizing Options

To modify the dropdown options, edit the `<ul class="dropdown-list">` section in `index.html`:

```html
<ul class="dropdown-list hide">
    <li id="option">Your Option<i class="ri-your-icon"></i></li>
    <li id="option">Another Option<i class="ri-another-icon"></i></li>
    <!-- Add more options as needed -->
</ul>
```

### Styling Customization

Key CSS variables you can modify in `style.css`:

- **Colors**: Change `background: #282828` and `#3C3C3C` for different themes
- **Dimensions**: Modify `width: 300px` to adjust dropdown width
- **Animation**: Adjust `transition` properties for different animation speeds
- **Typography**: Change font family from 'Poppins' to your preferred font

## CSS Classes

- `.dropdown-bar`: Main dropdown trigger area
- `.dropdown-list`: Container for dropdown options
- `.hide`: Utility class to hide/show dropdown
- `.rotate`: Animation class for arrow rotation
- `#option`: Individual dropdown items
- `#select-text`: Display text for selected option
- `#downBtn`: Dropdown arrow button

## JavaScript Functionality

The script provides:
- Toggle dropdown visibility on click
- Arrow rotation animation
- Option selection with text update
- Automatic dropdown close after selection

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization Examples

### Changing Colors
```css
body {
    background: #your-background-color;
}

.dropdown-bar, #option {
    background: #your-dropdown-color;
}
```

### Adding New Options
```html
<li id="option">Instagram<i class="ri-instagram-line"></i></li>
<li id="option">Discord<i class="ri-discord-line"></i></li>
```

### Modifying Animation Speed
```css
#downBtn {
    transition: transform 0.5s; /* Slower rotation */
}

#option {
    transition: background-color 0.5s; /* Slower hover effect */
}
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## Future Enhancements

- [ ] Multi-select functionality
- [ ] Search/filter options
- [ ] Keyboard navigation support
- [ ] Custom icon upload
- [ ] Different animation styles
- [ ] Mobile touch gestures

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Feel free to reach out if you have any questions or suggestions for improvements!

---

**Note**: Make sure to include the Remix Icons CDN link in your HTML file for icons to display properly:
```html
<link href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css" rel="stylesheet" />
```