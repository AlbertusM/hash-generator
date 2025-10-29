const { createApp } = Vue;

    createApp({
        data() {
            return {
                activeTab: 'generate',
                copyButtonText: 'Copy',
                generateForm: {
                    inputText: '',
                    algorithm: 'SHA-256',
                    result: ''
                },
                checkForm: {
                    inputText: '',
                    algorithm: 'SHA-256',
                    compareHash: '',
                    result: null
                }
            };
        },
        methods: {
            async generateHash() {
                if (!this.generateForm.inputText) {
                    alert('Please enter some text to hash');
                    return;
                }
                
                try {
                    const hash = await this.computeHash(
                        this.generateForm.inputText, 
                        this.generateForm.algorithm
                    );
                    this.generateForm.result = hash;
                } catch (error) {
                    alert('Error generating hash: ' + error.message);
                }
            },
            
            async checkHash() {
                if (!this.checkForm.inputText || !this.checkForm.compareHash) {
                    alert('Please enter both text and hash to compare');
                    return;
                }
                
                try {
                    const computedHash = await this.computeHash(
                        this.checkForm.inputText, 
                        this.checkForm.algorithm
                    );
                    const match = computedHash.toLowerCase() === this.checkForm.compareHash.trim().toLowerCase();
                    
                    if (match) {
                        this.checkForm.result = {
                            class: 'alert-success',
                            title: '✓ HASH MATCH',
                            message: 'The computed hash matches the provided hash.',
                            badge: 'VERIFIED',
                            badgeClass: 'match-success'
                        };
                    } else {
                        this.checkForm.result = {
                            class: 'alert-danger',
                            title: '✗ HASH MISMATCH',
                            message: 'The computed hash does not match the provided hash.',
                            badge: 'NOT VERIFIED',
                            badgeClass: 'match-error'
                        };
                    }
                } catch (error) {
                    alert('Error checking hash: ' + error.message);
                }
            },
            
            async computeHash(text, algorithm) {
                const encoder = new TextEncoder();
                const data = encoder.encode(text);
                const hashBuffer = await crypto.subtle.digest(algorithm, data);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
            },
            
            copyHash() {
                navigator.clipboard.writeText(this.generateForm.result).then(() => {
                    this.copyButtonText = 'Copied!';
                    setTimeout(() => {
                        this.copyButtonText = 'Copy';
                    }, 2000);
                });
            }
        }
    }).mount('#app');