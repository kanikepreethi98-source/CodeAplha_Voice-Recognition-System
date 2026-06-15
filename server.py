#!/usr/bin/env python3
"""
Voice Recognition System Backend Server
A Flask server prototype simulating speech processing and keyword extraction.
"""

import os
import random
import re
from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')

# Predefined keyword matching dictionaries for intent mapping
INTENTS_LOOKUP = {
    r'\b(turn\s+)?on\s+lights?\b': {
        'intent': 'toggle_lights',
        'parameters': {'state': 'ON'},
        'message': 'Command processed: Light system initialized.'
    },
    r'\b(turn\s+)?off\s+lights?\b': {
        'intent': 'toggle_lights',
        'parameters': {'state': 'OFF'},
        'message': 'Command processed: Lights shut down.'
    },
    r'\b(play\s+)?music\b': {
        'intent': 'control_music',
        'parameters': {'state': 'PLAYING'},
        'message': 'Command processed: Audio stream activated.'
    },
    r'\b(stop|pause\s+)?music\b': {
        'intent': 'control_music',
        'parameters': {'state': 'PAUSED'},
        'message': 'Command processed: Audio playback paused.'
    },
    r'\b(set\s+)?temp(erature)?\b': {
        'intent': 'set_thermostat',
        'parameters': {'default_target': 72},
        'message': 'Command processed: Room climate calibration triggered.'
    },
    r'\b(show\s+)?status\b': {
        'intent': 'system_status',
        'parameters': {},
        'message': 'Command processed: System audit log dumped.'
    }
}

@app.route('/')
def index():
    """Serve the index.html frontend file."""
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def send_static(path):
    """Serve static files like style.css and app.js."""
    return send_from_directory('.', path)

@app.route('/api/status', methods=['GET'])
def get_status():
    """Return system diagnostics and model health stats."""
    return jsonify({
        'status': 'ONLINE',
        'engine': 'Flask Speech NLP Engine v1.0',
        'accuracy_metric': 98.2,
        'inference_time_ms': 150,
        'supported_commands': [
            'turn on lights', 'turn off lights', 
            'play music', 'pause music', 
            'set temperature', 'show status'
        ],
        'hardware_state': {
            'mic_active': True,
            'noise_cancellation_db': 12
        }
    })

@app.route('/api/process-speech', methods=['POST'])
def process_speech():
    """
    Parse text transcript sent by the frontend, map it to intents
    using regex classifiers, and return action outputs.
    """
    data = request.get_json() or {}
    transcript = data.get('transcript', '').strip().lower()
    
    if not transcript:
        return jsonify({
            'success': False,
            'error': 'Empty transcript payload.'
        }), 400

    matched_intent = None
    action_payload = {}
    confidence = round(random.uniform(0.92, 0.99), 4)

    # Perform intent detection using NLP/Regex match rules
    for pattern, rule in INTENTS_LOOKUP.items():
        if re.search(pattern, transcript):
            matched_intent = rule['intent']
            action_payload = rule['parameters']
            
            # Extract number parameters if set temperature is requested
            if matched_intent == 'set_thermostat':
                numbers = re.findall(r'\d+', transcript)
                if numbers:
                    action_payload['target'] = int(numbers[0])
                else:
                    action_payload['target'] = rule['parameters']['default_target']
                    
            response_msg = rule['message']
            break
    else:
        matched_intent = 'unknown_intent'
        response_msg = "Command not recognized. Please retry speaking standard keywords."
        confidence = round(random.uniform(0.3, 0.65), 4)

    return jsonify({
        'success': True,
        'raw_transcript': transcript,
        'intent': matched_intent,
        'confidence': confidence,
        'action_payload': action_payload,
        'system_response': response_msg
    })

@app.route('/api/process-audio', methods=['POST'])
def process_audio():
    """
    Simulated binary audio chunk endpoint. Under production, this receives PCM/WAV
    buffers and runs deep acoustic feature extraction models (MFCC -> CNN).
    """
    if 'audio' not in request.files:
        return jsonify({
            'success': False,
            'error': 'No audio file payload found in multipart request.'
        }), 400

    audio_file = request.files['audio']
    # Under real conditions, you would parse the audio file with librosa or scipy:
    # y, sr = librosa.load(audio_file)
    # mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
    
    # Mocking recognition of mock files
    simulated_transcripts = [
        "turn on lights",
        "play music",
        "set temperature to seventy five",
        "show status"
    ]
    random_transcript = random.choice(simulated_transcripts)
    
    return jsonify({
        'success': True,
        'filename': audio_file.filename,
        'decoded_transcript': random_transcript,
        'confidence': round(random.uniform(0.94, 0.995), 4),
        'message': 'PCM wave frame decoding completed.'
    })

if __name__ == '__main__':
    print("======================================================")
    print(" VOICE RECOGNITION SYSTEM BACKEND RUNNING")
    print(" Served locally at http://127.0.0.1:5000")
    print("======================================================")
    # Set to debug mode if needed; default host ports configured
    app.run(host='127.0.0.1', port=5000, debug=True)
