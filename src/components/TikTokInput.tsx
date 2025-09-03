import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Linking,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { getTikTokRecipe } from '../utils/apiConfig';

interface TikTokInputProps {
  onRecipeExtracted?: (recipeData: any) => void;
  onExtractionStart?: () => void;
}

const TikTokInput: React.FC<TikTokInputProps> = ({ onRecipeExtracted, onExtractionStart }) => {
  const [tiktokLink, setTiktokLink] = useState('');
  //selectedfile should be DP.DR object type or ( | ) null. 
  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerResult | null>(null);
  //selectedFile: This state variable will hold the details of the picked file after the user selects one. 
  //It's a DocumentResult type, which is an object containing information like the file's uri (its local path), name, and size. It's initially null.

  const [isLoading, setIsLoading] = useState(false);

  // 📡 Hook up Android/iOS Share → handleSubmit
  useEffect(() => {
    const handleUrl = (event: { url: string }) => {
      console.log("Received shared URL:", event.url);

      setTiktokLink(event.url);
      handleSubmit(); // auto trigger
    };

    Linking.addEventListener("url", handleUrl);

    // handle cold starts (when app opened via Share)
    Linking.getInitialURL().then((url) => {
      if (url) {
        console.log("Initial shared URL:", url);
        setTiktokLink(url);
        handleSubmit();
      }
    });

    return () => {
      Linking.removeAllListeners("url");
    };
  }, []);

  const pickDocument = async () => {
    try {
      // After the user interacts with the Document Picker, result object will contain the file details.
      const result = await DocumentPicker.getDocumentAsync({ // This is the function that opens the native file picker UI & returns a result object.
        type: '*/*', //This option tells the picker to show all file types (*) for any category (*)
        copyToCacheDirectory: true, // This ensures the file is copied to the cache directory, which is a good practice for security.
      });

      
      // After the user interacts with the picker, result object will contain the file details.
      if (!result.canceled) { // If the user cancels the selection, result.canceled will be true. 
        setSelectedFile(result); // This updates the selectedFile state with the picked file details.
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

//handleSubmit: This function is triggered when the user clicks the "Extract TikTok Content" button.
const handleSubmit = async () => {
  // if tiktok link got unnecessary spaces, i.e not trimmed
  if (!tiktokLink.trim() && !selectedFile) {
    Alert.alert('Error', 'Please provide either a TikTok link or upload a file');
    return;
  }

  // After submit, the loading state to true 
  setIsLoading(true);

  // Notify parent component that extraction is starting
  if (onExtractionStart) {
    onExtractionStart();
  }

  // Here, we are calling the API, We are simply calling the API function that we defined in apiConfig.ts. 
  try {
    // If TikTok link is provided, use the new API function
    if (tiktokLink.trim()) {
      const recipe = await getTikTokRecipe(tiktokLink.trim());
      Alert.alert('Success', 'TikTok content extracted successfully!');

      setTiktokLink('');
      setSelectedFile(null);

      // Call the callback to pass extracted data to parent component
      if (onRecipeExtracted) {
        onRecipeExtracted(recipe);
      }

      return;
    }

    // If only file is provided, handle file upload (keeping existing logic for now)
    if (selectedFile && !selectedFile.canceled && selectedFile.assets?.[0]) {
      const file = selectedFile.assets[0];
      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        type: file.mimeType || 'application/octet-stream',
        name: file.name || 'uploaded_file',
      } as any);

      // For file upload, we'll need to implement a separate endpoint
      // For now, just show a message that file upload is not yet implemented
      Alert.alert('Info', 'File upload functionality will be implemented with the new proxy server');
      setSelectedFile(null);
      return;
    }
  } catch (error) {
    console.error('API Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    Alert.alert('Error', 'Failed to extract TikTok content. Please try again.');
  } finally {
    setIsLoading(false);
  }
};

  return (
    <View style={styles.container}>
      {/* TikTok Link Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>TikTok Link (Optional)</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Paste TikTok link here..."
          placeholderTextColor="#999999"
          value={tiktokLink} //using controlled inputs to set state
          onChangeText={setTiktokLink} //and update state
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* File Upload */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Upload File (Optional)</Text>
        <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
          <Text style={styles.uploadButtonText}>
            {selectedFile && !selectedFile.canceled && selectedFile.assets?.[0]
              ? `Selected: ${selectedFile.assets[0].name}`
              : 'Choose File'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitButton, isLoading && styles.submitButtonDisabled, { pointerEvents: isLoading ? 'none' : 'auto' }]}
        onPress={handleSubmit}
        disabled={isLoading}
      >
        <Text style={styles.submitButtonText}>
          {isLoading ? 'Processing...' : 'Extract TikTok Content'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#333333',
  },
  uploadButton: {
    borderWidth: 1,
    borderColor: '#865439',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },
  uploadButtonText: {
    fontSize: 16,
    color: '#865439',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#865439',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});



export default TikTokInput; 