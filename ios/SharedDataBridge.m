//  SharedDataBridge.m
//Why: Required Objective-C syntax to complete the module registration.


#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(SharedDataBridge, NSObject) //Registers SharedDataBridge (your Swift class) as a React Native module, inheriting from NSObject.
RCT_EXTERN_METHOD(getSharedUrl:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
@end //What: Closes the interface declaration.Why: Required Objective-C syntax to complete the module registration.


//What: Declares the getSharedUrl method, specifying its parameters: resolve (to return the URL) and reject (to handle errors).
//Why: Makes getSharedUrl callable from JavaScript as a Promise-based function (e.g., SharedDataBridge.getSharedUrl()).
//Function: Maps the Swift method to JavaScript, matching the @objc function in SharedDataBridge.swift.
