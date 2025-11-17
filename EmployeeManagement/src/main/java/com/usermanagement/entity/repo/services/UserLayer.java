package com.usermanagement.entity.repo.services;


import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.usermanagement.entity.UserEntity;
import com.usermanagement.entity.repo.userRepo;

@Service
public class UserLayer {

	@Autowired
	private userRepo urepo;
	
	public List<UserEntity> getAllUser(){
		
		return urepo.findAll();
	}
	
	public Optional<UserEntity> getUserById( int id) {
		
		return urepo.findById(id);
	}
	
	public UserEntity addUser(UserEntity user) {
		
		return urepo.save(user);
	}
	
	public UserEntity updateUser(int id , UserEntity user) {
		
		UserEntity check = urepo.getById(id);
		
		
		if(check != null) {
			check.setUsername(user.getUsername());
			check.setEmail(user.getEmail());
			check.setRole(user.getRole());
			check.setPhoneNo(user.getPhoneNo());
		}
		else {
			return null;
		}
		
		return urepo.save(check);
		
		
	}
	
	public String deleteUser(int id) {
		
		urepo.deleteById(id);
		
		return "User Deleted";
		
	}
	
}
