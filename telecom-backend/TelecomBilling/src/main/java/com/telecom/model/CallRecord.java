package com.telecom.model;

import jakarta.persistence.*;

@Entity
@Table(name = "call_records")
public class CallRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;

    private String planName;

    private String startTime;

    private int durationMinutes;

    private int freeMinutes;

    private double peakCharge;

    private double offPeakCharge;

    private double totalCharge;

    public CallRecord() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPlanName() {
        return planName;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(int durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public int getFreeMinutes() {
        return freeMinutes;
    }

    public void setFreeMinutes(int freeMinutes) {
        this.freeMinutes = freeMinutes;
    }

    public double getPeakCharge() {
        return peakCharge;
    }

    public void setPeakCharge(double peakCharge) {
        this.peakCharge = peakCharge;
    }

    public double getOffPeakCharge() {
        return offPeakCharge;
    }

    public void setOffPeakCharge(double offPeakCharge) {
        this.offPeakCharge = offPeakCharge;
    }

    public double getTotalCharge() {
        return totalCharge;
    }

    public void setTotalCharge(double totalCharge) {
        this.totalCharge = totalCharge;
    }
}