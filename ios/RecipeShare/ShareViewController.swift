import UIKit
import Social

//Defining a class ShareView.. that inherits from SLCompose... which is apple's built in share extension controller
//
//Object: Everytime iOS runs your extension, it creates an instance (object) of ShareViewController, which is accessed by self. to make changes in the code

class ShareViewController: SLComposeServiceViewController {

//  This is a function (method) that runs when the user taps “Post” in the share sheet, override as we are inheriting from SLcompose... its polymorphism in action , since we are overriding default didSelectPost
  
    override func didSelectPost() { //no params/return, returns void by default
      
//extensionContext is a property (inherited from SLComposeServiceViewController) that holds shared data (like URLs, images).
      
        if let item = extensionContext?.inputItems.first as? NSExtensionItem {
            if let attachments = item.attachments {
              for provider in attachments {
                    if
                      provider.hasItemConformingToTypeIdentifier("public.url") { //not a closure, just aw\n if statement
                      
                      //provider.loadItem(params) { ... } Calling the loadItem method. The last argument is a closure (anonymous function) wrapped in {}.
                        provider.loadItem(forTypeIdentifier: "public.url", options: nil)
                    { (url, error) in //this is a closure that runs when url is ready or error occurs
                            if let shareURL = url as? URL {
                                // Save to App Group using UserDefaults
                                let defaults = UserDefaults(suiteName: "group.com.bitebit.bitebitrecipe")
                                defaults?.set(shareURL.absoluteString, forKey: "sharedURL")
                                defaults?.synchronize()

                                // Trigger main app via custom scheme
                                if let appURL = URL(string: "bitebitrecipe://shared") {
                                    _ = self.openURL(appURL)
                                }
                            }
                        }
                    }
                }
            }
        }
        self.extensionContext?.completeRequest(returningItems: [], completionHandler: nil)
    }

  //A custom function to open a URL (e.g., bitebitrecipe://shared) by finding a system object that can handle the openURL: action
    private func openURL(_ url: URL) -> Bool {
//      Creates a variable responder of type UIResponder? (an optional iOS         object that can respond to events).
//      Sets it to self (the current ShareViewController).
        var responder: UIResponder? = self
        //Creates a selector (a reference to a method named openURL:). Used to ask objects in the responder chain if they can perform openURL:.
        let selectorOpenURL = sel_registerName("openURL:")

      
      //oops through the responder chain, checking each object to see if it can handle openURL:. If one can, it performs the action and returns true. If none can, returns false.
        while responder != nil {
            if responder?.responds(to: selectorOpenURL) == true {
                let _ = responder?.perform(selectorOpenURL, with: url)
                return true
            }
            responder = responder?.next
        }
        return false
    }
}
