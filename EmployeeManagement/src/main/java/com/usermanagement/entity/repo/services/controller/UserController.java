package com.usermanagement.entity.repo.services.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.usermanagement.entity.UserEntity;
import com.usermanagement.entity.repo.services.UserLayer;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class UserController {
	
	@Autowired
	private UserLayer ulayer;
	
	@GetMapping("/get")
	public List<UserEntity> getAllUser(){
		
		return ulayer.getAllUser();
	}
	
	@GetMapping("/get/{id}")
	public Optional<UserEntity> getUser(@PathVariable int id) {
		
		return ulayer.getUserById(id);
	}
	
	@PostMapping("/post")
	public UserEntity addUser(@RequestBody UserEntity user) {
		return ulayer.addUser(user);
	}
	
	@PutMapping("/put/{id}")
	public UserEntity updateUser(@PathVariable int id , @RequestBody UserEntity user) {
		return ulayer.updateUser(id, user);
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteUser(@PathVariable int id) {
		return ulayer.deleteUser(id);
	}

}
