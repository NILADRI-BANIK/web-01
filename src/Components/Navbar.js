import React, { useState } from "react";
import "./Navbar.css";
import logo from "../Assets/logo.svg";
import { HiOutlineBars3 } from "react-icons/hi2";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import CommentRoundedIcon from "@mui/icons-material/CommentRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const menuOptions = [
        {
            text: "Home",
            icon: <HomeIcon />,
        },
        {
            text: "About",
            icon: <InfoIcon />,
        },
        {
            text: "Testimonials",
            icon: <CommentRoundedIcon />,
        },
        {
            text: "Contact",
            icon: <PhoneRoundedIcon />,
        },
        {
            text: "Cart",
            icon: <ShoppingCartRoundedIcon />,
        },
    ];
    return (
        <nav className="navbar-container">
            <div className="nav-logo-container">
                <img src={logo} alt="Company Logo" />
            </div>
            
            <div className="navbar-links-container">
                <a href="">Products <span className="dropdown-arrow">▼</span></a>
                <a href="">Resources <span className="dropdown-arrow">▼</span></a>
                <a href="">Clients</a>
                <a href="">Testimonials</a>
                <a href="">Contact Us</a>
                
                <div className="navbar-buttons-container">
                    <button className="nav-button host-button">Host</button>
                    <button className="nav-button candidate-button">For Candidate</button>
                    <button className="nav-button login-button">Log in</button>
                </div>
            </div>
            
            <div className="navbar-menu-container">
                <HiOutlineBars3 onClick={() => setOpenMenu(true)} />
            </div>
            
            <Drawer open={openMenu} onClose={() => setOpenMenu(false)} anchor="right">
                <Box sx={{ width: 250 }} role="presentation">
                    <List>
                        {menuOptions.map((item) => (
                            <ListItem key={item.text} disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    <Divider />
                    <div className="mobile-nav-buttons">
                        <button className="nav-button host-button">Host</button>
                        <button className="nav-button candidate-button">For Candidate</button>
                        <button className="nav-button login-button">Log in</button>
                    </div>
                </Box>
            </Drawer>
        </nav>
    );
};

export default Navbar;