//
//  SharedDataBridge.swift
//  bitebitrecipe
//
//  Created by Miraj Prasai on 8/14/25.
//
import React
import Foundation

@objc(SharedDataBridge) //Marks the SharedDataBridge class as accessible to Objective-C, which React Native’s bridge uses.
//@objc exposes the class to JavaScript.

class SharedDataBridge: NSObject { //NSObject ensures the class works with React Native’s bridge
  
  @objc func getSharedUrl(_ resolve: RCTPromiseResolveBlock,
                          rejecter reject: RCTPromiseRejectBlock) {
    let sharedDefaults = UserDefaults(suiteName: "group.com.bitebit.RecipeShare")
//    Creates a UserDefaults object for the App Group, matching the one used in the Share Extension.
//    Why: Reads the stored TikTok URL from the shared storage via UserDefaults object
    let url = sharedDefaults?.string(forKey: "sharedUrl")
//    What: Gets the URL string stored under the key "sharedUrl" under the object (set by the Share Extension).
//    Why: Retrieves the TikTok URL (e.g., "https://www.tiktok.com/...") or nil if none exists.
    
    // Clear it so it doesn't trigger again next launch
    sharedDefaults?.removeObject(forKey: "sharedUrl") //Clears the URL from UserDefaults after reading it.
    
    
    print("Fetched URL: \(url ?? "none")")
    resolve(url) //Sends the URL (or nil) back to JavaScript via the resolve closure.
  }
}


//@objc func getSharedUrl(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock):
//
//What: Defines a function getSharedUrl that JavaScript can call. It takes two parameters: resolve (to return the URL) and reject (to handle errors).
//Why: React Native uses Promises for async operations. resolve sends the URL to JavaScript; reject sends errors if something fails.
//Function: A method with two closure parameters (RCTPromiseResolveBlock and RCTPromiseRejectBlock are closure types).
//Analogy: The courier’s job is to deliver the URL (resolve) or report a problem (reject).
