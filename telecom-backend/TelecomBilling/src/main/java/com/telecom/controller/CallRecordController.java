package com.telecom.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.telecom.model.CallRecord;
import com.telecom.service.CallRecordService;

@RestController
@RequestMapping("/calls")
@CrossOrigin(origins = {
    "http://localhost:5173"
})
public class CallRecordController {

    @Autowired
    private CallRecordService service;

    // Save
    @PostMapping("/save")
    public CallRecord saveCall(@RequestBody CallRecord callRecord) {

        return service.saveCall(callRecord);
    }

    // Get All
    @GetMapping("/all")
    public List<CallRecord> getAllCalls() {

        return service.getAllCalls();
    }

    // Get One
    @GetMapping("/{id}")
    public CallRecord getCall(@PathVariable Long id) {

        return service.getCall(id);
    }

    // Update
    @PutMapping("/update/{id}")
    public CallRecord updateCall(@PathVariable Long id,
                                 @RequestBody CallRecord callRecord) {

        return service.updateCall(id, callRecord);
    }

    // Delete
    @DeleteMapping("/delete/{id}")
    public String deleteCall(@PathVariable Long id) {

        return service.deleteCall(id);
    }

}