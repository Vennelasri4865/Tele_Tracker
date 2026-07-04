package com.telecom.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.telecom.model.CallRecord;
import com.telecom.repository.CallRecordRepository;

@Service
public class CallRecordService {

    @Autowired
    private CallRecordRepository repository;

    // Save
    public CallRecord saveCall(CallRecord callRecord) {
        return repository.save(callRecord);
    }

    // Get All
    public List<CallRecord> getAllCalls() {
        return repository.findAll();
    }

    // Get One
    public CallRecord getCall(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Update
    public CallRecord updateCall(Long id, CallRecord record) {

        CallRecord old = repository.findById(id).orElse(null);

        if(old != null) {

            old.setCustomerName(record.getCustomerName());
            old.setPlanName(record.getPlanName());
            old.setStartTime(record.getStartTime());
            old.setDurationMinutes(record.getDurationMinutes());
            old.setFreeMinutes(record.getFreeMinutes());
            old.setPeakCharge(record.getPeakCharge());
            old.setOffPeakCharge(record.getOffPeakCharge());
            old.setTotalCharge(record.getTotalCharge());

            return repository.save(old);
        }

        return null;
    }

    // Delete
    public String deleteCall(Long id) {

        repository.deleteById(id);

        return "Deleted Successfully";
    }

}